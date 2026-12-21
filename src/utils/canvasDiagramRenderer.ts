import { DIAGRAM_PALETTE, getDrawioSpec, type DrawioDiagramId, type DrawioNode, type DrawioSpec } from './drawioExport';

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawMultilineText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  cy: number,
  fontSize: number,
  fill: string,
  bold?: boolean,
  align: CanvasTextAlign = 'center'
): void {
  const lines = text.split('\n');
  const lh = fontSize * 1.28;
  const startY = cy - ((lines.length - 1) * lh) / 2;
  ctx.font = `${bold ? 700 : 400} ${fontSize}px Arial, "Segoe UI", "DejaVu Sans", sans-serif`;
  ctx.fillStyle = fill;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  for (let i = 0; i < lines.length; i += 1) {
    ctx.fillText(lines[i], x, startY + i * lh);
  }
}

function drawArrowHead(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string
): void {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const len = 8;
  ctx.save();
  ctx.translate(x2, y2);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-len, -3.6);
  ctx.lineTo(-len, 3.6);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

/**
 * Direct Canvas 2D renderer for DrawioSpec.
 * Avoids Blob/SVG-to-Image decoding completely so export never times out or crashes in sandboxed iframes.
 */
export async function renderSpecToPngBytes(
  spec: DrawioSpec,
  scale = 1.5
): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(spec.width * scale));
  canvas.height = Math.max(1, Math.round(spec.height * scale));

  try {
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Не удалось инициализировать canvas для экспорта PNG.');
    }

    ctx.scale(scale, scale);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, spec.width, spec.height);

    const nodeMap = new Map<string, DrawioNode>(spec.nodes.map((n) => [n.id, n]));

    // 1. Nodes
    for (const n of spec.nodes) {
      const sw = n.strokeWidth ?? 1.1;
      ctx.save();
      ctx.lineWidth = sw;
      ctx.strokeStyle = n.stroke;
      ctx.fillStyle = n.fill;
      ctx.setLineDash(n.dashed ? [5, 3] : []);

      if (n.shape === 'actor') {
        const cx = n.x + n.w / 2;
        const top = n.y + 8;
        ctx.setLineDash([]);
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(cx, top + 8, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(cx, top + 19);
        ctx.lineTo(cx, top + 46);
        ctx.moveTo(cx - 16, top + 28);
        ctx.lineTo(cx + 16, top + 28);
        ctx.moveTo(cx, top + 46);
        ctx.lineTo(cx - 13, top + 66);
        ctx.moveTo(cx, top + 46);
        ctx.lineTo(cx + 13, top + 66);
        ctx.stroke();

        drawMultilineText(ctx, n.label, cx, top + 82, n.fontSize ?? 11, n.fontColor ?? '#1A1916', true, 'center');
      } else if (n.shape === 'ellipse') {
        ctx.beginPath();
        ctx.ellipse(n.x + n.w / 2, n.y + n.h / 2, n.w / 2, n.h / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        drawMultilineText(ctx, n.label, n.x + n.w / 2, n.y + n.h / 2, n.fontSize ?? 10, n.fontColor ?? '#1A1916', n.bold);
      } else if (n.shape === 'lifeline') {
        const cx = n.x + n.w / 2;
        ctx.beginPath();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 1.1;
        ctx.moveTo(cx, n.y + 38);
        ctx.lineTo(cx, n.y + n.h);
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.strokeStyle = n.stroke;
        ctx.fillStyle = n.fill;
        ctx.lineWidth = 1.2;
        drawRoundedRectPath(ctx, n.x, n.y, n.w, 38, 3);
        ctx.fill();
        ctx.stroke();
        drawMultilineText(ctx, n.label, cx, n.y + 19, n.fontSize ?? 10.5, n.fontColor ?? '#1A1916', true);
      } else if (n.shape === 'group') {
        drawRoundedRectPath(ctx, n.x, n.y, n.w, n.h, 3);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);
        drawMultilineText(ctx, n.label, n.x + n.w / 2, n.y + 16, n.fontSize ?? 12, n.fontColor ?? '#0F2933', true);
      } else if (n.shape === 'note') {
        const f = 10;
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(n.x + n.w - f, n.y);
        ctx.lineTo(n.x + n.w, n.y + f);
        ctx.lineTo(n.x + n.w, n.y + n.h);
        ctx.lineTo(n.x, n.y + n.h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.setLineDash([]);
        ctx.lineWidth = 1;
        ctx.fillStyle = '#F1F5F9';
        ctx.beginPath();
        ctx.moveTo(n.x + n.w - f, n.y);
        ctx.lineTo(n.x + n.w - f, n.y + f);
        ctx.lineTo(n.x + n.w, n.y + f);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        drawMultilineText(ctx, n.label, n.x + n.w / 2, n.y + n.h / 2, n.fontSize ?? 9.5, n.fontColor ?? '#1E293B', n.bold);
      } else {
        const rx = n.shape === 'stadium' ? n.h / 2 : n.shape === 'rounded' ? 10 : 2;
        drawRoundedRectPath(ctx, n.x, n.y, n.w, n.h, rx);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);
        const align: CanvasTextAlign = n.align === 'left' ? 'left' : 'center';
        const tx = n.align === 'left' ? n.x + 10 : n.x + n.w / 2;
        drawMultilineText(ctx, n.label, tx, n.y + n.h / 2, n.fontSize ?? 11, n.fontColor ?? '#0F2933', n.bold, align);
      }
      ctx.restore();
    }

    // 2. Edges
    for (const e of spec.edges) {
      const s = e.source ? nodeMap.get(e.source) : undefined;
      const t = e.target ? nodeMap.get(e.target) : undefined;
      const sx = e.x1 ?? (s ? s.x + s.w / 2 : 0);
      const sy = e.y1 ?? (s ? s.y + s.h / 2 : 0);
      const tx = e.x2 ?? (t ? t.x + t.w / 2 : 0);
      const ty = e.y2 ?? (t ? t.y + t.h / 2 : 0);

      let p1x = sx;
      let p1y = sy;
      let p2x = tx;
      let p2y = ty;
      const firstWp = e.waypoints && e.waypoints.length > 0 ? e.waypoints[0] : undefined;
      const lastWp = e.waypoints && e.waypoints.length > 0 ? e.waypoints[e.waypoints.length - 1] : undefined;
      if (s && e.x1 === undefined) {
        const refX = firstWp ? firstWp[0] : tx;
        const refY = firstWp ? firstWp[1] : ty;
        const dx = refX - sx;
        const dy = refY - sy;
        if (Math.abs(dx) > Math.abs(dy)) {
          p1x = dx > 0 ? s.x + s.w : s.x;
          p1y = Math.max(s.y + 8, Math.min(s.y + s.h - 8, refY));
        } else {
          p1y = dy > 0 ? s.y + s.h : s.y;
          p1x = Math.max(s.x + 12, Math.min(s.x + s.w - 12, refX));
        }
      }
      if (t && e.x2 === undefined) {
        const refX = lastWp ? lastWp[0] : sx;
        const refY = lastWp ? lastWp[1] : sy;
        const dx = refX - tx;
        const dy = refY - ty;
        if (Math.abs(dx) > Math.abs(dy)) {
          p2x = dx > 0 ? t.x + t.w : t.x;
          p2y = Math.max(t.y + 8, Math.min(t.y + t.h - 8, refY));
        } else {
          p2y = dy > 0 ? t.y + t.h : t.y;
          p2x = Math.max(t.x + 12, Math.min(t.x + t.w - 12, refX));
        }
      }

      const pts: [number, number][] = [[p1x, p1y], ...(e.waypoints ?? []), [p2x, p2y]];
      const strokeColor = e.stroke ?? DIAGRAM_PALETTE.edge;

      ctx.save();
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.2;
      ctx.setLineDash(e.dashed ? [4, 3] : []);
      ctx.beginPath();
      for (let i = 0; i < pts.length; i += 1) {
        if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
        else ctx.lineTo(pts[i][0], pts[i][1]);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      if (e.endArrow !== 'none' && pts.length >= 2) {
        const prev = pts[pts.length - 2];
        const last = pts[pts.length - 1];
        if (e.endArrow === 'open') {
          const angle = Math.atan2(last[1] - prev[1], last[0] - prev[0]);
          const len = 8;
          ctx.save();
          ctx.translate(last[0], last[1]);
          ctx.rotate(angle);
          ctx.strokeStyle = strokeColor;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(-len, -4);
          ctx.lineTo(0, 0);
          ctx.lineTo(-len, 4);
          ctx.stroke();
          ctx.restore();
        } else {
          drawArrowHead(ctx, prev[0], prev[1], last[0], last[1], strokeColor);
        }
      }

      if (e.label) {
        const midIdx = Math.floor(pts.length / 2);
        const lx = (pts[midIdx - 1][0] + pts[midIdx][0]) / 2 + (e.labelDx ?? 0);
        const ly = (pts[midIdx - 1][1] + pts[midIdx][1]) / 2 + (e.labelDy ?? 0);
        const lines = e.label.split('\n');
        const lh = 11.5;
        ctx.font = '400 9.5px Arial, "Segoe UI", "DejaVu Sans", sans-serif';
        const maxMeasured = lines.reduce((m, ln) => Math.max(m, ctx.measureText(ln).width), 0);
        const labelW = Math.min(280, Math.max(36, maxMeasured + 8));
        const labelH = lines.length * lh + 2;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
        drawRoundedRectPath(ctx, lx - labelW / 2, ly - labelH / 2, labelW, labelH, 2);
        ctx.fill();
        ctx.fillStyle = '#1E293B';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const startY = ly - ((lines.length - 1) * lh) / 2;
        for (let li = 0; li < lines.length; li += 1) {
          ctx.fillText(lines[li], lx, startY + li * lh);
        }
      }
      ctx.restore();
    }

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((b) => {
        if (b) resolve(b);
        else reject(new Error('Не удалось сформировать PNG.'));
      }, 'image/png');
    });
    const buffer = await blob.arrayBuffer();
    return {
      bytes: new Uint8Array(buffer),
      width: Math.round(spec.width),
      height: Math.round(spec.height),
    };
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

export function renderDiagramPngBytes(
  id: DrawioDiagramId,
  scale = 1.5
): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  return renderSpecToPngBytes(getDrawioSpec(id), scale);
}
