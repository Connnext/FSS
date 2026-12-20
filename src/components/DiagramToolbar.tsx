import { useState } from 'react';
import { Download, FileCode2, Image as ImageIcon, Loader2 } from 'lucide-react';
import { downloadSvgElement, findLiveDiagramSvg, downloadBlob } from '../utils/diagramExport';
import { renderDiagramPngBytes } from '../utils/canvasDiagramRenderer';
import { downloadDrawioDiagram, getDiagramSvgString, type DrawioDiagramId } from '../utils/drawioExport';

interface DiagramToolbarProps {
  diagramId: DrawioDiagramId;
  fileBase?: string;
  compact?: boolean;
}

export function DiagramToolbar({ diagramId, fileBase, compact }: DiagramToolbarProps) {
  const [busy, setBusy] = useState<'png' | null>(null);
  const name = fileBase ?? diagramId;

  const handlePng = async () => {
    setBusy('png');
    try {
      const { bytes } = await renderDiagramPngBytes(diagramId, 1.5);
      downloadBlob(
        new Blob([bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer], { type: 'image/png' }),
        `${name}.png`
      );
    } finally {
      setBusy(null);
    }
  };

  const handleSvg = () => {
    const liveSvg = findLiveDiagramSvg(diagramId);
    if (liveSvg) {
      downloadSvgElement(liveSvg, `${name}.svg`);
      return;
    }
    const { svg } = getDiagramSvgString(diagramId);
    downloadBlob(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), `${name}.svg`);
  };

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={() => downloadDrawioDiagram(diagramId)}
        title="Скачать редактируемый файл для draw.io / diagrams.net"
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-[#E4E2DC] bg-[#FAF9F5] px-2.5 py-1 text-[11.5px] font-medium text-[#1A1916] transition-colors hover:border-[#0369A1] hover:bg-[#F0F9FF] hover:text-[#0369A1]"
      >
        <FileCode2 className="h-3.5 w-3.5" />
        <span>{compact ? '.drawio' : 'Скачать .drawio'}</span>
      </button>

      <button
        type="button"
        onClick={handlePng}
        disabled={busy === 'png'}
        title="Скачать изображение PNG (2x) для вставки в Word"
        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-[#E4E2DC] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#3D3B36] transition-colors hover:bg-[#EEEDE7] disabled:opacity-60"
      >
        {busy === 'png' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ImageIcon className="h-3.5 w-3.5" />}
        <span>PNG</span>
      </button>

      <button
        type="button"
        onClick={handleSvg}
        title="Скачать векторный SVG"
        className="inline-flex items-center gap-1 whitespace-nowrap rounded border border-[#E4E2DC] bg-white px-2 py-1 text-[11.5px] font-medium text-[#55534D] transition-colors hover:bg-[#EEEDE7]"
      >
        <Download className="h-3 w-3" />
        <span>SVG</span>
      </button>
    </div>
  );
}
