export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadTextFile(content: string, filename: string, mime = 'application/xml;charset=utf-8'): void {
  downloadBlob(new Blob([content], { type: mime }), filename);
}

export function serializeSvgElement(svgEl: SVGSVGElement): { svgString: string; width: number; height: number } {
  const vb = svgEl.viewBox.baseVal;
  const width = vb && vb.width > 0 ? vb.width : svgEl.getBoundingClientRect().width || 920;
  const height = vb && vb.height > 0 ? vb.height : svgEl.getBoundingClientRect().height || 480;

  const clone = svgEl.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));
  clone.setAttribute('viewBox', `0 0 ${width} ${height}`);

  // Clean font stack inside exported SVG so draw/Word/browsers render Cyrillic cleanly
  const styleNode = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  styleNode.textContent = `
    text { font-family: "IBM Plex Sans", "Segoe UI", Arial, sans-serif; }
  `;
  clone.insertBefore(styleNode, clone.firstChild);

  const serializer = new XMLSerializer();
  return {
    svgString: serializer.serializeToString(clone),
    width,
    height,
  };
}

export function downloadSvgElement(svgEl: SVGSVGElement, filename: string): void {
  const { svgString } = serializeSvgElement(svgEl);
  downloadTextFile(svgString, filename.endsWith('.svg') ? filename : `${filename}.svg`, 'image/svg+xml;charset=utf-8');
}

export function yieldToBrowser(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

export async function svgStringToPngBytes(
  svgString: string,
  width: number,
  height: number,
  scale = 1.5
): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  let image: HTMLImageElement | null = null;
  let canvas: HTMLCanvasElement | null = null;

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      image = el;
      const timer = setTimeout(() => reject(new Error('Таймаут отрисовки диаграммы в PNG.')), 10000);
      el.onload = () => {
        clearTimeout(timer);
        resolve(el);
      };
      el.onerror = (err) => {
        clearTimeout(timer);
        reject(err);
      };
      el.src = url;
    });

    canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Не удалось инициализировать canvas для экспорта PNG.');
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      canvas!.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Не удалось сформировать PNG.'));
      }, 'image/png');
    });

    const buffer = await pngBlob.arrayBuffer();
    return {
      bytes: new Uint8Array(buffer),
      width: Math.round(width),
      height: Math.round(height),
    };
  } finally {
    if (image) {
      (image as HTMLImageElement).onload = null;
      (image as HTMLImageElement).onerror = null;
      (image as HTMLImageElement).src = '';
    }
    if (canvas) {
      canvas.width = 0;
      canvas.height = 0;
    }
    URL.revokeObjectURL(url);
  }
}

export async function downloadSvgElementAsPng(svgEl: SVGSVGElement, filename: string, scale = 2): Promise<void> {
  const { svgString, width, height } = serializeSvgElement(svgEl);
  const { bytes } = await svgStringToPngBytes(svgString, width, height, scale);
  downloadBlob(
    new Blob([bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer], { type: 'image/png' }),
    filename.endsWith('.png') ? filename : `${filename}.png`
  );
}

export function findLiveDiagramSvg(diagramId: string): SVGSVGElement | null {
  return document.querySelector(`svg[data-diagram-id="${diagramId}"]`);
}
