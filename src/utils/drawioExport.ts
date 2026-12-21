import {
  MILESTONES,
  QUALITY_BRANCHES,
  SCENARIOS,
  SHARED_SPECIALISTS,
  STATE_MACHINES,
  TEAM_UNITS,
  UML_ENTITIES,
  UML_RELATIONS,
  WIREFRAME_SCREENS,
  BBW_BLOCKS,
} from '../data/fssData';
import { downloadTextFile } from './diagramExport';

export type DrawioDiagramId =
  | 'fig06_seq_c1'
  | 'fig06_seq_c2'
  | 'fig06_seq_c3'
  | 'fig06_seq_c4'
  | 'fig06_seq_c5'
  | 'fig06_seq_c6'
  | 'fig07_quality_tree'
  | 'fig08_1_context'
  | 'fig08_2_bbw1'
  | 'fig08_3_bbw2_client'
  | 'fig08_4_bbw2_planning'
  | 'fig08_5_bbw2_orders'
  | 'fig08_6_bbw2_materials'
  | 'fig08_7_bbw2_finance'
  | 'fig08_8_bbw2_reports'
  | 'fig09_deployment'
  | 'fig10_uml_classes'
  | 'fig11_sm_booking'
  | 'fig11_sm_order'
  | 'fig11_sm_shift'
  | 'fig12_accounting_materials'
  | 'fig13_ui_map'
  | 'fig16_teams'
  | 'fig17_roadmap';

export interface DiagramCatalogEntry {
  id: DrawioDiagramId;
  sectionId: string;
  figLabel: string;
  title: string;
  filename: string;
}

export const DIAGRAM_CATALOG: DiagramCatalogEntry[] = [
  { id: 'fig06_seq_c1', sectionId: 's6', figLabel: 'Рис. 6.1', title: 'Sequence — С1 Онлайн-запись и обслуживание', filename: '06_1_Sequence_C1.drawio' },
  { id: 'fig06_seq_c2', sectionId: 's6', figLabel: 'Рис. 6.2', title: 'Sequence — С2 Приём без записи', filename: '06_2_Sequence_C2.drawio' },
  { id: 'fig06_seq_c3', sectionId: 's6', figLabel: 'Рис. 6.3', title: 'Sequence — С3 Перемойка по претензии', filename: '06_3_Sequence_C3.drawio' },
  { id: 'fig06_seq_c4', sectionId: 's6', figLabel: 'Рис. 6.4', title: 'Sequence — С4 Кассовая смена', filename: '06_4_Sequence_C4.drawio' },
  { id: 'fig06_seq_c5', sectionId: 's6', figLabel: 'Рис. 6.5', title: 'Sequence — С5 Поступление и инвентаризация', filename: '06_5_Sequence_C5.drawio' },
  { id: 'fig06_seq_c6', sectionId: 's6', figLabel: 'Рис. 6.6', title: 'Sequence — С6 Отчёты, выплаты и версии услуг', filename: '06_6_Sequence_C6.drawio' },
  { id: 'fig07_quality_tree', sectionId: 's7', figLabel: 'Рис. 7.1', title: 'Дерево атрибутов качества', filename: '07_Derevo_kachestva.drawio' },
  { id: 'fig08_1_context', sectionId: 's8', figLabel: 'Рис. 8.1', title: 'Контекстная диаграмма (исправленная)', filename: '08_1_Kontekstnaya_diagramma.drawio' },
  { id: 'fig08_2_bbw1', sectionId: 's8', figLabel: 'Рис. 8.2', title: 'BBW 1 уровень — 6 модулей (исправленная)', filename: '08_2_BBW_1_uroven.drawio' },
  { id: 'fig08_3_bbw2_client', sectionId: 's8', figLabel: 'Рис. 8.3', title: 'BBW 2 — Клиентское обслуживание', filename: '08_3_BBW2_Klient.drawio' },
  { id: 'fig08_4_bbw2_planning', sectionId: 's8', figLabel: 'Рис. 8.4', title: 'BBW 2 — Планирование и распределение работ', filename: '08_4_BBW2_Planirovanie.drawio' },
  { id: 'fig08_5_bbw2_orders', sectionId: 's8', figLabel: 'Рис. 8.5', title: 'BBW 2 — Управление заказами и выполнением', filename: '08_5_BBW2_Zakazy.drawio' },
  { id: 'fig08_6_bbw2_materials', sectionId: 's8', figLabel: 'Рис. 8.6', title: 'BBW 2 — Учёт расходных материалов', filename: '08_6_BBW2_Materialy.drawio' },
  { id: 'fig08_7_bbw2_finance', sectionId: 's8', figLabel: 'Рис. 8.7', title: 'BBW 2 — Финансовый учёт', filename: '08_7_BBW2_Finansy.drawio' },
  { id: 'fig08_8_bbw2_reports', sectionId: 's8', figLabel: 'Рис. 8.8', title: 'BBW 2 — Отчётность', filename: '08_8_BBW2_Otchetnost.drawio' },
  { id: 'fig09_deployment', sectionId: 's9', figLabel: 'Рис. 9.1', title: 'Диаграмма развертывания', filename: '09_Razvertyvanie.drawio' },
  { id: 'fig10_uml_classes', sectionId: 's10', figLabel: 'Рис. 10.1', title: 'UML-диаграмма классов в пакетах', filename: '10_UML_klassy.drawio' },
  { id: 'fig11_sm_booking', sectionId: 's11', figLabel: 'Рис. 11.1', title: 'Состояния объекта «Запись»', filename: '11_1_Statusy_Zapis.drawio' },
  { id: 'fig11_sm_order', sectionId: 's11', figLabel: 'Рис. 11.2', title: 'Состояния объекта «Заказ-наряд»', filename: '11_2_Statusy_Zakaz.drawio' },
  { id: 'fig11_sm_shift', sectionId: 's11', figLabel: 'Рис. 11.3', title: 'Состояния объекта «Кассовая смена»', filename: '11_3_Statusy_Smena.drawio' },
  { id: 'fig12_accounting_materials', sectionId: 's12', figLabel: 'Рис. 12.1', title: 'Схема движения расходных материалов', filename: '12_Uchet_materialov.drawio' },
  { id: 'fig13_ui_map', sectionId: 's13', figLabel: 'Рис. 13.1', title: 'Карта экранов UI и действия по ролям', filename: '13_UI_karta_ekranov.drawio' },
  { id: 'fig16_teams', sectionId: 's16', figLabel: 'Рис. 16.1', title: 'Организация команд (6 модулей)', filename: '16_Organizatsia_komand.drawio' },
  { id: 'fig17_roadmap', sectionId: 's17', figLabel: 'Рис. 17.1', title: 'План внедрения и развития', filename: '17_Plan_vnedrenia.drawio' },
];

export const DIAGRAM_PALETTE = {
  frameFill: '#F3F9FB',
  frameStroke: '#4BA3B5',
  frameInnerFill: '#E9F4F7',
  moduleFill: '#DDF3F7',
  moduleStroke: '#2F7D8F',
  cardFill: '#FFFFFF',
  cardStroke: '#4BA3B5',
  actorFill: '#FEF3C7',
  actorStroke: '#B45309',
  extFill: '#F1F5F9',
  extStroke: '#64748B',
  textDark: '#1A1916',
  textMuted: '#334155',
  edge: '#334155',
} as const;

export type NodeShape = 'rect' | 'actor' | 'rounded' | 'stadium' | 'note' | 'group' | 'ellipse' | 'lifeline';

export interface DrawioNode {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  shape: NodeShape;
  fill: string;
  stroke: string;
  fontColor?: string;
  fontSize?: number;
  bold?: boolean;
  dashed?: boolean;
  align?: 'center' | 'left';
  vAlign?: 'top' | 'middle';
  strokeWidth?: number;
}

export interface DrawioEdge {
  id: string;
  source?: string;
  target?: string;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  label?: string;
  dashed?: boolean;
  stroke?: string;
  endArrow?: 'block' | 'open' | 'none';
  startDiamond?: 'filled' | 'empty';
  waypoints?: [number, number][];
  labelDx?: number;
  labelDy?: number;
}

export interface DrawioSpec {
  name: string;
  width: number;
  height: number;
  nodes: DrawioNode[];
  edges: DrawioEdge[];
}

function escXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapTextLines(text: string, maxChars: number, maxLines = 2): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if ((cur + ' ' + w).length <= maxChars) {
      cur += ' ' + w;
    } else {
      lines.push(cur);
      cur = w;
      if (lines.length === maxLines - 1) {
        break;
      }
    }
  }
  const usedWords = lines.join(' ').split(/\s+/).filter(Boolean).length;
  const rest = words.slice(usedWords).join(' ');
  if (rest) {
    if (lines.length < maxLines) {
      lines.push(rest.length > maxChars + 4 ? rest.slice(0, maxChars + 1).trimEnd() + '…' : rest);
    }
  } else if (cur && lines.length < maxLines) {
    lines.push(cur);
  }
  return lines;
}

function nodeToStyle(n: DrawioNode): string {
  const parts: string[] = [];
  if (n.shape === 'actor') {
    parts.push('shape=umlActor', 'verticalLabelPosition=bottom', 'verticalAlign=top', 'html=1');
  } else if (n.shape === 'stadium') {
    parts.push('rounded=1', 'arcSize=50', 'whiteSpace=wrap', 'html=1');
  } else if (n.shape === 'rounded') {
    parts.push('rounded=1', 'arcSize=16', 'whiteSpace=wrap', 'html=1');
  } else if (n.shape === 'note') {
    parts.push('shape=note', 'size=12', 'whiteSpace=wrap', 'html=1');
  } else if (n.shape === 'ellipse') {
    parts.push('ellipse', 'whiteSpace=wrap', 'html=1');
  } else if (n.shape === 'group') {
    parts.push('rounded=0', 'whiteSpace=wrap', 'html=1', `verticalAlign=${n.vAlign ?? 'top'}`, 'spacingTop=6');
  } else if (n.shape === 'lifeline') {
    parts.push('shape=umlLifeline', 'perimeter=lifelinePerimeter', 'whiteSpace=wrap', 'html=1', 'container=1', 'size=38');
  } else {
    parts.push('rounded=0', 'whiteSpace=wrap', 'html=1');
  }
  parts.push(`fillColor=${n.fill}`);
  parts.push(`strokeColor=${n.stroke}`);
  parts.push(`fontColor=${n.fontColor ?? '#1A1916'}`);
  parts.push(`fontSize=${n.fontSize ?? 11}`);
  if (n.bold) parts.push('fontStyle=1');
  if (n.dashed) parts.push('dashed=1', 'dashPattern=5 4');
  if (n.align) parts.push(`align=${n.align}`, 'spacingLeft=8');
  if (n.strokeWidth) parts.push(`strokeWidth=${n.strokeWidth}`);
  parts.push('fontFamily=Arial');
  return parts.join(';');
}

function specToDrawioXml(spec: DrawioSpec): string {
  const cells: string[] = [
    '<mxCell id="0" />',
    '<mxCell id="1" parent="0" />',
  ];

  spec.nodes.forEach((n) => {
    const labelHtml = escXml(n.label).replace(/\n/g, '&lt;br&gt;');
    cells.push(
      `<mxCell id="${escXml(n.id)}" value="${labelHtml}" style="${nodeToStyle(n)}" vertex="1" parent="1">` +
        `<mxGeometry x="${Math.round(n.x)}" y="${Math.round(n.y)}" width="${Math.round(n.w)}" height="${Math.round(n.h)}" as="geometry" />` +
      `</mxCell>`
    );
  });

  spec.edges.forEach((e) => {
    const styleParts = [
      'edgeStyle=orthogonalEdgeStyle',
      'rounded=0',
      'html=1',
      `strokeColor=${e.stroke ?? '#475569'}`,
      'fontColor=#1E293B',
      'fontSize=10',
      'labelBackgroundColor=#FFFFFF',
      'fontFamily=Arial',
    ];
    if (e.dashed) styleParts.push('dashed=1', 'dashPattern=5 4');
    if (e.endArrow === 'none') styleParts.push('endArrow=none');
    else if (e.endArrow === 'open') styleParts.push('endArrow=open', 'endFill=0');
    else styleParts.push('endArrow=block', 'endFill=1');

    if (e.startDiamond === 'filled') styleParts.push('startArrow=diamond', 'startFill=1', 'startSize=10');
    if (e.startDiamond === 'empty') styleParts.push('startArrow=diamond', 'startFill=0', 'startSize=10');

    const attrs = [`id="${escXml(e.id)}"`, `style="${styleParts.join(';')}"`, 'edge="1"', 'parent="1"'];
    if (e.label) attrs.push(`value="${escXml(e.label).replace(/\n/g, '&lt;br&gt;')}"`);
    if (e.source) attrs.push(`source="${escXml(e.source)}"`);
    if (e.target) attrs.push(`target="${escXml(e.target)}"`);

    let geomInner = '';
    if (!e.source && e.x1 !== undefined && e.y1 !== undefined) {
      geomInner += `<mxPoint x="${Math.round(e.x1)}" y="${Math.round(e.y1)}" as="sourcePoint" />`;
    }
    if (!e.target && e.x2 !== undefined && e.y2 !== undefined) {
      geomInner += `<mxPoint x="${Math.round(e.x2)}" y="${Math.round(e.y2)}" as="targetPoint" />`;
    }
    if (e.waypoints && e.waypoints.length > 0) {
      geomInner += `<Array as="points">${e.waypoints.map(([wx, wy]) => `<mxPoint x="${Math.round(wx)}" y="${Math.round(wy)}" />`).join('')}</Array>`;
    }
    if (e.labelDy || e.labelDx) {
      geomInner += `<mxPoint x="${Math.round(e.labelDx ?? 0)}" y="${Math.round(e.labelDy ?? 0)}" as="offset" />`;
    }

    cells.push(
      `<mxCell ${attrs.join(' ')}><mxGeometry relative="1" as="geometry">${geomInner}</mxGeometry></mxCell>`
    );
  });

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<mxfile host="app.diagrams.net" modified="${new Date().toISOString()}" agent="AutoMoyka FSS" version="24.7.0">\n` +
    `  <diagram id="${escXml(spec.name.replace(/\s+/g, '_'))}" name="${escXml(spec.name)}">\n` +
    `    <mxGraphModel dx="1200" dy="800" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${Math.round(spec.width + 40)}" pageHeight="${Math.round(spec.height + 40)}" math="0" shadow="0">\n` +
    `      <root>\n        ${cells.join('\n        ')}\n      </root>\n` +
    `    </mxGraphModel>\n` +
    `  </diagram>\n` +
    `</mxfile>`
  );
}

// Render any DrawioSpec to crisp standalone SVG (used for embedding inside .docx Word files)
export function specToSvgString(spec: DrawioSpec): { svg: string; width: number; height: number } {
  const nodeMap = new Map(spec.nodes.map((n) => [n.id, n]));
  const markerId = `m_${spec.name.length}_${Math.abs(spec.name.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7))}`;

  const renderLines = (
    text: string,
    cx: number,
    cy: number,
    fontSize: number,
    fill: string,
    bold?: boolean,
    anchor: 'middle' | 'start' = 'middle'
  ) => {
    const lines = text.split('\n');
    const lh = fontSize * 1.28;
    const startY = cy - ((lines.length - 1) * lh) / 2 + fontSize * 0.35;
    return lines
      .map(
        (ln, i) =>
          `<text x="${cx}" y="${(startY + i * lh).toFixed(1)}" text-anchor="${anchor}" font-size="${fontSize}" font-weight="${bold ? 700 : 400}" fill="${fill}" font-family="Arial, sans-serif">${escXml(ln)}</text>`
      )
      .join('');
  };

  const nodesSvg = spec.nodes
    .map((n) => {
      const sw = n.strokeWidth ?? 1.1;
      const dash = n.dashed ? ' stroke-dasharray="5 3"' : '';
      if (n.shape === 'actor') {
        const cx = n.x + n.w / 2;
        const top = n.y + 8;
        return (
          `<g>` +
          `<circle cx="${cx}" cy="${top + 8}" r="11" fill="${n.fill}" stroke="${n.stroke}" stroke-width="1.3"/>` +
          `<line x1="${cx}" y1="${top + 19}" x2="${cx}" y2="${top + 46}" stroke="${n.stroke}" stroke-width="1.3"/>` +
          `<line x1="${cx - 16}" y1="${top + 28}" x2="${cx + 16}" y2="${top + 28}" stroke="${n.stroke}" stroke-width="1.3"/>` +
          `<line x1="${cx}" y1="${top + 46}" x2="${cx - 13}" y2="${top + 66}" stroke="${n.stroke}" stroke-width="1.3"/>` +
          `<line x1="${cx}" y1="${top + 46}" x2="${cx + 13}" y2="${top + 66}" stroke="${n.stroke}" stroke-width="1.3"/>` +
          renderLines(n.label, cx, top + 82, n.fontSize ?? 11, n.fontColor ?? '#1A1916', true) +
          `</g>`
        );
      }
      if (n.shape === 'ellipse') {
        return `<g><ellipse cx="${n.x + n.w / 2}" cy="${n.y + n.h / 2}" rx="${n.w / 2}" ry="${n.h / 2}" fill="${n.fill}" stroke="${n.stroke}" stroke-width="${sw}"/>${renderLines(n.label, n.x + n.w / 2, n.y + n.h / 2, n.fontSize ?? 10, n.fontColor ?? '#1A1916', n.bold)}</g>`;
      }
      if (n.shape === 'lifeline') {
        const cx = n.x + n.w / 2;
        return (
          `<g>` +
          `<line x1="${cx}" y1="${n.y + 38}" x2="${cx}" y2="${n.y + n.h}" stroke="#94A3B8" stroke-dasharray="4 4" stroke-width="1.1"/>` +
          `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="38" rx="3" fill="${n.fill}" stroke="${n.stroke}" stroke-width="1.2"/>` +
          renderLines(n.label, cx, n.y + 19, n.fontSize ?? 10.5, n.fontColor ?? '#1A1916', true) +
          `</g>`
        );
      }
      const rx = n.shape === 'stadium' ? n.h / 2 : n.shape === 'rounded' ? 10 : 2;
      if (n.shape === 'group') {
        return (
          `<g>` +
          `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="3" fill="${n.fill}" stroke="${n.stroke}" stroke-width="${sw}"${dash}/>` +
          renderLines(n.label, n.x + n.w / 2, n.y + 16, n.fontSize ?? 12, n.fontColor ?? '#0F2933', true) +
          `</g>`
        );
      }
      if (n.shape === 'note') {
        const f = 10;
        const d = `M ${n.x} ${n.y} L ${n.x + n.w - f} ${n.y} L ${n.x + n.w} ${n.y + f} L ${n.x + n.w} ${n.y + n.h} L ${n.x} ${n.y + n.h} Z`;
        return (
          `<g>` +
          `<path d="${d}" fill="${n.fill}" stroke="${n.stroke}" stroke-width="${sw}"/>` +
          `<path d="M ${n.x + n.w - f} ${n.y} L ${n.x + n.w - f} ${n.y + f} L ${n.x + n.w} ${n.y + f}" fill="#F1F5F9" stroke="${n.stroke}" stroke-width="1"/>` +
          renderLines(n.label, n.x + n.w / 2, n.y + n.h / 2, n.fontSize ?? 9.5, n.fontColor ?? '#1E293B', n.bold) +
          `</g>`
        );
      }
      const textAnchor = n.align === 'left' ? 'start' : 'middle';
      const tx = n.align === 'left' ? n.x + 10 : n.x + n.w / 2;
      return (
        `<g>` +
        `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rx}" fill="${n.fill}" stroke="${n.stroke}" stroke-width="${sw}"${dash}/>` +
        renderLines(n.label, tx, n.y + n.h / 2, n.fontSize ?? 11, n.fontColor ?? '#0F2933', n.bold, textAnchor) +
        `</g>`
      );
    })
    .join('');

  const edgesSvg = spec.edges
    .map((e) => {
      const s = e.source ? nodeMap.get(e.source) : undefined;
      const t = e.target ? nodeMap.get(e.target) : undefined;
      const sx = e.x1 ?? (s ? s.x + s.w / 2 : 0);
      const sy = e.y1 ?? (s ? s.y + s.h / 2 : 0);
      const tx = e.x2 ?? (t ? t.x + t.w / 2 : 0);
      const ty = e.y2 ?? (t ? t.y + t.h / 2 : 0);

      // Compute clean rectangle perimeter intersection if no explicit x1/y1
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
      const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${Math.round(x)} ${Math.round(y)}`).join(' ');
      const dash = e.dashed ? ' stroke-dasharray="4 3"' : '';
      const markerEnd =
        e.endArrow === 'none'
          ? ''
          : e.endArrow === 'open'
            ? ` marker-end="url(#${markerId}_open)"`
            : ` marker-end="url(#${markerId})"`;
      const midIdx = Math.floor(pts.length / 2);
      const lx = (pts[midIdx - 1][0] + pts[midIdx][0]) / 2 + (e.labelDx ?? 0);
      const ly = (pts[midIdx - 1][1] + pts[midIdx][1]) / 2 + (e.labelDy ?? 0);
      const labelLines = e.label ? e.label.split('\n') : [];
      const maxChars = labelLines.reduce((m, sLine) => Math.max(m, sLine.length), 0);
      const labelW = labelLines.length > 0 ? Math.min(260, Math.max(54, maxChars * 5.6 + 12)) : 0;
      const labelLh = 11.5;
      const labelH = labelLines.length * labelLh + 2;
      const labelStartY = ly - ((labelLines.length - 1) * labelLh) / 2 + 3.2;

      return (
        `<g>` +
        `<path d="${d}" fill="none" stroke="${e.stroke ?? '#475569'}" stroke-width="1.2"${dash}${markerEnd}/>` +
        (labelLines.length > 0
          ? `<rect x="${(lx - labelW / 2).toFixed(1)}" y="${(ly - labelH / 2).toFixed(1)}" width="${labelW.toFixed(1)}" height="${labelH.toFixed(1)}" rx="2" fill="#FFFFFF" fill-opacity="0.96"/>` +
            labelLines
              .map(
                (ln, li) =>
                  `<text x="${lx.toFixed(1)}" y="${(labelStartY + li * labelLh).toFixed(1)}" text-anchor="middle" font-size="9.5" fill="#1E293B" font-family="Arial, sans-serif">${escXml(ln)}</text>`
              )
              .join('')
          : '') +
        `</g>`
      );
    })
    .join('');

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${spec.width}" height="${spec.height}" viewBox="0 0 ${spec.width} ${spec.height}">` +
    `<defs>` +
    `<marker id="${markerId}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="${DIAGRAM_PALETTE.edge}"/></marker>` +
    `<marker id="${markerId}_open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 9 5 L 0 9" fill="none" stroke="${DIAGRAM_PALETTE.edge}" stroke-width="1.5"/></marker>` +
    `</defs>` +
    `<rect x="0" y="0" width="${spec.width}" height="${spec.height}" fill="#FFFFFF"/>` +
    nodesSvg +
    edgesSvg +
    `</svg>`;
  return { svg, width: spec.width, height: spec.height };
}

function buildDrawioSpec(id: DrawioDiagramId): DrawioSpec {
  // Section 6 Sequence Diagrams
  if (id.startsWith('fig06_seq_')) {
    const code = id.replace('fig06_seq_', '');
    const sc = SCENARIOS.find((s) => s.id === code) ?? SCENARIOS[0];
    const colW = 168;
    const leftPad = 36;
    const width = Math.max(800, leftPad * 2 + sc.participants.length * colW);
    const height = 118 + sc.sequence.length * 48;
    const nodes: DrawioNode[] = sc.participants.map((p, i) => ({
      id: `p_${i}`,
      label: p,
      x: leftPad + i * colW + 14,
      y: 18,
      w: 140,
      h: height - 34,
      shape: 'lifeline',
      fill: '#F7F6F2',
      stroke: '#334155',
      bold: true,
      fontSize: 10.5,
    }));
    const edges: DrawioEdge[] = sc.sequence.map((m, i) => {
      const sIdx = Math.max(0, sc.participants.indexOf(m.from));
      const tIdx = Math.max(0, sc.participants.indexOf(m.to));
      const y = 84 + i * 46;
      const sx = leftPad + sIdx * colW + 84;
      const tx = leftPad + tIdx * colW + 84;
      const isSelf = m.kind === 'self';
      return {
        id: `msg_${i}`,
        x1: sx,
        y1: y,
        x2: isSelf ? sx + 4 : tx,
        y2: isSelf ? y + 18 : y,
        waypoints: isSelf ? [[sx + 40, y], [sx + 40, y + 18]] : undefined,
        label: m.label,
        labelDy: isSelf ? -10 : -11,
        labelDx: isSelf ? 4 : 0,
        dashed: m.kind === 'reply',
        endArrow: m.kind === 'reply' ? 'open' : 'block',
        stroke: '#1E293B',
      };
    });
    return { name: `Sequence ${sc.code}`, width, height, nodes, edges };
  }

  switch (id) {
    case 'fig07_quality_tree': {
      const boxW = 420;
      const boxH = 82;
      const leftX = 24;
      const rightX = 516;
      const spineX = 480;
      const startY = 100;
      const rowStep = 96;
      const nodes: DrawioNode[] = [
        {
          id: 'qt_root',
          label: 'Система автомойки хороша, если обеспечивает быстрое и удобное\nобслуживание, целостный учёт заказов и материалов, надёжность и роли',
          x: 130, y: 16, w: 700, h: 60, shape: 'rounded', fill: '#FFFFFF', stroke: '#334155', bold: true, fontSize: 11.5,
        },
        ...QUALITY_BRANCHES.map((qb, idx) => {
          const metricLines = wrapTextLines(qb.metric, 58, 3);
          return {
            id: `qb_${idx}`,
            label: [`${qb.priority}. ${qb.name}`, ...metricLines].join('\n'),
            x: idx % 2 === 0 ? leftX : rightX,
            y: startY + Math.floor(idx / 2) * rowStep,
            w: boxW,
            h: boxH,
            shape: 'rounded' as NodeShape,
            fill: '#FAF9F5',
            stroke: '#64748B',
            align: 'left' as const,
            fontSize: 9.8,
          };
        }),
      ];
      const edges: DrawioEdge[] = [
        {
          id: 'qe_spine',
          x1: spineX,
          y1: 76,
          x2: spineX,
          y2: startY + 2 * rowStep + boxH / 2,
          endArrow: 'none',
          stroke: '#64748B',
        },
        ...QUALITY_BRANCHES.map((_, idx) => {
          const isLeft = idx % 2 === 0;
          const midY = startY + Math.floor(idx / 2) * rowStep + boxH / 2;
          return {
            id: `qe_${idx}`,
            x1: spineX,
            y1: midY,
            x2: isLeft ? leftX + boxW : rightX,
            y2: midY,
            endArrow: 'none' as const,
            stroke: '#64748B',
          };
        }),
      ];
      return { name: 'Дерево качества', width: 960, height: 392, nodes, edges };
    }

    case 'fig08_1_context': {
      return {
        name: '8.1 Контекстная диаграмма',
        width: 960,
        height: 430,
        nodes: [
          { id: 'sys_bound', label: 'Граница информационной системы', x: 255, y: 20, w: 450, h: 320, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, fontSize: 12.5, bold: true },
          { id: 'sys_core', label: 'Система автоматизации\nработы автомойки\n(4 поста · 4 роли · MVP)', x: 325, y: 125, w: 310, h: 120, shape: 'rect', fill: DIAGRAM_PALETTE.moduleFill, stroke: DIAGRAM_PALETTE.moduleStroke, fontSize: 14, bold: true },
          { id: 'act_client', label: 'Клиент', x: 65, y: 48, w: 54, h: 90, shape: 'actor', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke },
          { id: 'act_admin', label: 'Администратор', x: 65, y: 205, w: 54, h: 90, shape: 'actor', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke },
          { id: 'act_washer', label: 'Мойщик', x: 840, y: 48, w: 54, h: 90, shape: 'actor', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke },
          { id: 'act_owner', label: 'Владелец', x: 840, y: 205, w: 54, h: 90, shape: 'actor', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke },
          { id: 'ext_kkt', label: 'Внешняя онлайн-касса (54-ФЗ)\n(вне прямой интеграции MVP)', x: 24, y: 350, w: 230, h: 56, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10.5 },
        ],
        edges: [
          { id: 'c1', x1: 122, y1: 78, x2: 325, y2: 145, label: 'Запись и выбор услуг', dashed: true },
          { id: 'c2', x1: 325, y1: 162, x2: 122, y2: 96, label: 'Уведомления (внутр. канал в MVP)', dashed: true },
          { id: 'a1', x1: 122, y1: 235, x2: 325, y2: 192, label: 'Приём, заказы, оплаты, чек, склад', dashed: true },
          { id: 'a2', x1: 325, y1: 210, x2: 122, y2: 256, label: 'Посты, итоги смены, остатки', dashed: true },
          { id: 'w1', x1: 635, y1: 150, x2: 836, y2: 80, label: 'Назначенные работы', dashed: true },
          { id: 'w2', x1: 836, y1: 102, x2: 635, y2: 168, label: 'Старт и завершение работ', dashed: true },
          { id: 'o1', x1: 836, y1: 238, x2: 635, y2: 196, label: 'Версии услуг и фиксация выплат', dashed: true },
          { id: 'o2', x1: 635, y1: 218, x2: 836, y2: 258, label: 'Отчёты и начисления', dashed: true },
          { id: 'k1', x1: 92, y1: 300, x2: 122, y2: 350, label: 'Оплата / чек (вручную)', dashed: true, stroke: DIAGRAM_PALETTE.extStroke },
        ],
      };
    }

    case 'fig08_2_bbw1': {
      return {
        name: '8.2 BBW 1 уровень',
        width: 1120,
        height: 540,
        nodes: [
          { id: 'b_frame', label: 'Система автоматизации работы автомойки (BBW 1)', x: 16, y: 12, w: 1088, h: 516, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true, fontSize: 13 },
          { id: 'ui', label: 'Пользовательский веб-интерфейс\n(единая точка входа: Клиент · Администратор · Мойщик · Владелец)', x: 300, y: 50, w: 520, h: 58, shape: 'rect', fill: DIAGRAM_PALETTE.moduleFill, stroke: DIAGRAM_PALETTE.moduleStroke, bold: true, fontSize: 11.5 },
          { id: 'm1', label: '1. Клиентское обслуживание', x: 64, y: 204, w: 256, h: 74, shape: 'rect', fill: DIAGRAM_PALETTE.moduleFill, stroke: DIAGRAM_PALETTE.moduleStroke, bold: true, fontSize: 11.5 },
          { id: 'm2', label: '2. Планирование и\nраспределение работ', x: 432, y: 204, w: 256, h: 74, shape: 'rect', fill: DIAGRAM_PALETTE.moduleFill, stroke: DIAGRAM_PALETTE.moduleStroke, bold: true, fontSize: 11.5 },
          { id: 'm3', label: '3. Управление заказами\nи выполнением', x: 800, y: 204, w: 256, h: 74, shape: 'rect', fill: DIAGRAM_PALETTE.moduleFill, stroke: DIAGRAM_PALETTE.moduleStroke, bold: true, fontSize: 11.5 },
          { id: 'm4', label: '4. Учёт расходных\nматериалов', x: 64, y: 416, w: 256, h: 74, shape: 'rect', fill: DIAGRAM_PALETTE.moduleFill, stroke: DIAGRAM_PALETTE.moduleStroke, bold: true, fontSize: 11.5 },
          { id: 'm6', label: '6. Отчётность', x: 432, y: 416, w: 256, h: 74, shape: 'rect', fill: DIAGRAM_PALETTE.moduleFill, stroke: DIAGRAM_PALETTE.moduleStroke, bold: true, fontSize: 11.5 },
          { id: 'm5', label: '5. Финансовый учёт', x: 800, y: 416, w: 256, h: 74, shape: 'rect', fill: DIAGRAM_PALETTE.moduleFill, stroke: DIAGRAM_PALETTE.moduleStroke, bold: true, fontSize: 11.5 },
        ],
        edges: [
          { id: 'ui1', x1: 350, y1: 108, x2: 192, y2: 204, waypoints: [[350, 134], [192, 134]], label: 'Каталог / запись', dashed: true },
          { id: 'ui2', x1: 560, y1: 108, x2: 560, y2: 204, label: 'Посты / мойщики', dashed: true, labelDy: -16 },
          { id: 'ui3', x1: 770, y1: 108, x2: 928, y2: 204, waypoints: [[770, 134], [928, 134]], label: 'Заказы / старт-стоп', dashed: true },
          { id: 'ui4', x1: 300, y1: 79, x2: 64, y2: 453, waypoints: [[38, 79], [38, 453]], label: 'Поступления /\nИнвентаризация', dashed: true, stroke: DIAGRAM_PALETTE.moduleStroke, labelDx: 66, labelDy: -160 },
          { id: 'ui5', x1: 820, y1: 79, x2: 1056, y2: 453, waypoints: [[1082, 79], [1082, 453]], label: 'Оплата, чек,\nвыплаты', dashed: true, stroke: DIAGRAM_PALETTE.moduleStroke, labelDx: -66, labelDy: -160 },
          { id: 'ui6', x1: 600, y1: 108, x2: 600, y2: 416, waypoints: [[732, 108], [732, 376], [600, 376]], label: 'Запрос отчётов', dashed: true, stroke: DIAGRAM_PALETTE.moduleStroke, labelDx: 0, labelDy: -104 },
          { id: 'e12', x1: 320, y1: 241, x2: 432, y2: 241, label: 'Услуги и\nдлительность', dashed: true, labelDy: -16 },
          { id: 'e23', x1: 688, y1: 226, x2: 800, y2: 226, label: 'Пост и мойщик', dashed: true, labelDy: -12 },
          { id: 'e32', x1: 800, y1: 256, x2: 688, y2: 256, label: 'Занятость /\nрезерв поста', dashed: true, labelDy: 14 },
          { id: 'e13', x1: 260, y1: 204, x2: 860, y2: 204, waypoints: [[260, 168], [860, 168]], label: 'Клиент, авто, запись, версии услуг', dashed: true, labelDy: -10 },
          { id: 'e31', x1: 840, y1: 278, x2: 260, y2: 278, waypoints: [[840, 312], [260, 312]], label: 'Сигнал готовности авто → уведомление', dashed: true, labelDy: 11 },
          { id: 'e34', x1: 816, y1: 278, x2: 192, y2: 416, waypoints: [[816, 344], [192, 344]], label: 'Завершённый заказ и нормы', dashed: true, labelDx: -120, labelDy: -11 },
          { id: 'e35', x1: 928, y1: 278, x2: 928, y2: 416, label: 'Стоимость,\nуслуги и %', dashed: true },
          { id: 'e36', x1: 865, y1: 278, x2: 642, y2: 416, waypoints: [[865, 368], [642, 368]], label: 'Заказы и\nперемойки', dashed: true, labelDx: 12, labelDy: 16 },
          { id: 'e26', x1: 520, y1: 278, x2: 520, y2: 416, label: 'Загрузка\nпостов', dashed: true, labelDy: 24 },
          { id: 'e46', x1: 320, y1: 453, x2: 432, y2: 453, label: 'Остатки /\nрасхождения', dashed: true, labelDy: -16 },
          { id: 'e56', x1: 800, y1: 453, x2: 688, y2: 453, label: 'Оплаты и\nначисления', dashed: true, labelDy: -16 },
        ],
      };
    }

    case 'fig08_3_bbw2_client':
      return {
        name: '8.3 BBW 2 — Клиентское обслуживание',
        width: 920, height: 390,
        nodes: [
          { id: 'f', label: '3. BBW — Клиентское обслуживание', x: 16, y: 12, w: 888, h: 366, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
          { id: 'cat', label: 'Каталог услуг\n(версии, цены, нормы, %)', x: 80, y: 66, w: 230, h: 68, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'cli', label: 'Учёт клиентов и автомобилей', x: 580, y: 66, w: 250, h: 68, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'onl', label: 'Онлайн-запись', x: 80, y: 192, w: 230, h: 62, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'walk', label: 'Приём клиентов без записи', x: 580, y: 192, w: 250, h: 62, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'not', label: 'Уведомления\n(внутренний канал в MVP)', x: 330, y: 294, w: 250, h: 62, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'ext_p', label: '→ В Планирование и Заказы', x: 345, y: 192, w: 210, h: 62, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10 },
          { id: 'ext_r', label: 'Готовность авто\n(из модуля Заказов)', x: 665, y: 296, w: 190, h: 56, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 9.5 },
        ],
        edges: [
          { id: 'e1', x1: 195, y1: 134, x2: 195, y2: 192, label: 'Услуги и версии' },
          { id: 'e2', x1: 270, y1: 134, x2: 615, y2: 192, waypoints: [[270, 160], [615, 160]], label: 'Услуги, цена и длительность' },
          { id: 'e3', x1: 640, y1: 134, x2: 245, y2: 192, waypoints: [[640, 174], [245, 174]], label: 'Клиент и авто' },
          { id: 'e4', x1: 710, y1: 134, x2: 710, y2: 192, label: 'Клиент и авто' },
          { id: 'e5', x1: 310, y1: 223, x2: 345, y2: 223, dashed: true },
          { id: 'e6', x1: 580, y1: 223, x2: 555, y2: 223, dashed: true },
          { id: 'e7', x1: 195, y1: 254, x2: 330, y2: 325, waypoints: [[195, 325]], label: 'Подтверждение записи' },
          { id: 'e8', x1: 665, y1: 324, x2: 580, y2: 324, label: 'Авто готово', dashed: true },
        ],
      };

    case 'fig08_4_bbw2_planning':
      return {
        name: '8.4 BBW 2 — Планирование и распределение работ',
        width: 920, height: 370,
        nodes: [
          { id: 'f', label: '4. BBW — Планирование и распределение работ', x: 16, y: 12, w: 888, h: 346, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
          { id: 'ext_in', label: 'Запись (С1) /\nзаказ-наряд (С1–С3)', x: 48, y: 138, w: 190, h: 74, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10 },
          { id: 'sch', label: 'Планирование и\nрасписание постов (4 поста)', x: 320, y: 74, w: 280, h: 74, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'ass', label: 'Распределение работ\n(назначение мойщика)', x: 320, y: 224, w: 280, h: 74, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'ext_w', label: 'Учётные записи\nс ролью «мойщик»', x: 676, y: 228, w: 190, h: 66, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10 },
          { id: 'ext_rep', label: 'В модуль Отчётность\n(загрузка постов)', x: 676, y: 78, w: 190, h: 66, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10 },
        ],
        edges: [
          { id: 'e1', x1: 238, y1: 158, x2: 320, y2: 112, waypoints: [[272, 158], [272, 112]], label: 'Свободные слоты / резерв поста', dashed: true },
          { id: 'e2', x1: 238, y1: 196, x2: 320, y2: 260, waypoints: [[272, 196], [272, 260]], label: 'Назначенный мойщик (после приезда)', dashed: true },
          { id: 'e3', x1: 460, y1: 148, x2: 460, y2: 224, label: 'Свободный пост и интервал' },
          { id: 'e4', x1: 676, y1: 261, x2: 600, y2: 261, label: 'Список мойщиков', dashed: true },
          { id: 'e5', x1: 600, y1: 111, x2: 676, y2: 111, label: 'Загрузка', dashed: true },
        ],
      };

    case 'fig08_5_bbw2_orders':
      return {
        name: '8.5 BBW 2 — Управление заказами и выполнением',
        width: 1020, height: 420,
        nodes: [
          { id: 'f', label: '5. BBW — Управление заказами и выполнением', x: 16, y: 12, w: 988, h: 396, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
          { id: 'in_c', label: 'Из модуля 1 (Клиентское\nобслуживание): запись / версии', x: 42, y: 74, w: 225, h: 64, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 9.8 },
          { id: 'in_p', label: 'Из модуля 2 (Планирование):\nпост и мойщик', x: 42, y: 166, w: 225, h: 58, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 9.8 },
          { id: 'act_a', label: 'Администратор', x: 64, y: 268, w: 50, h: 86, shape: 'actor', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke },
          { id: 'ord', label: 'Управление\nзаказ-нарядами', x: 374, y: 100, w: 250, h: 76, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'rew', label: 'Управление перемойками\n(отдельный заказ, 0 ₽)', x: 192, y: 288, w: 245, h: 70, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'exe', label: 'Выполнение работ\n(старт и завершение)', x: 520, y: 288, w: 245, h: 70, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'act_w', label: 'Мойщик', x: 882, y: 268, w: 50, h: 86, shape: 'actor', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke },
          { id: 'out_4', label: 'В модуль 4 (Учёт материалов)', x: 750, y: 48, w: 230, h: 40, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 9.5 },
          { id: 'out_5', label: 'В модуль 5 (Финансовый учёт)', x: 750, y: 98, w: 230, h: 40, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 9.5 },
          { id: 'out_6', label: 'В модуль 6 (Отчётность)', x: 750, y: 148, w: 230, h: 40, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 9.5 },
          { id: 'out_1', label: 'В модуль 1 (Готовность авто)', x: 750, y: 198, w: 230, h: 40, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 9.5 },
        ],
        edges: [
          { id: 'e1', x1: 267, y1: 106, x2: 374, y2: 120, dashed: true, label: 'Запись / версии', labelDy: -11 },
          { id: 'e2', x1: 267, y1: 194, x2: 374, y2: 152, dashed: true, label: 'Пост и мойщик', labelDy: 12 },
          { id: 'e3', x1: 424, y1: 176, x2: 280, y2: 288, waypoints: [[424, 224], [280, 224]], label: 'Исходный заказ (ссылка)' },
          { id: 'e4', x1: 350, y1: 288, x2: 454, y2: 176, waypoints: [[350, 248], [454, 248]], label: 'Новый заказ-перемойка' },
          { id: 'e5', x1: 525, y1: 176, x2: 600, y2: 288, waypoints: [[525, 224], [600, 224]], label: 'Назначенные услуги' },
          { id: 'e6', x1: 675, y1: 288, x2: 575, y2: 176, waypoints: [[675, 248], [575, 248]], label: 'Факт и время работ' },
          { id: 'ea', x1: 118, y1: 322, x2: 192, y2: 322, label: 'Претензия /\nперемойка', dashed: true, labelDy: -16 },
          { id: 'e7', x1: 876, y1: 322, x2: 765, y2: 322, label: 'Старт / финиш', dashed: true, labelDy: -11 },
          { id: 'eo4', x1: 624, y1: 114, x2: 750, y2: 68, waypoints: [[650, 114], [650, 68]], dashed: true, label: 'Заказ и нормы', labelDx: 48, labelDy: -10 },
          { id: 'eo5', x1: 624, y1: 126, x2: 750, y2: 118, dashed: true, label: 'Стоимость и %', labelDx: 10, labelDy: -10 },
          { id: 'eo6', x1: 624, y1: 144, x2: 750, y2: 168, waypoints: [[650, 144], [650, 168]], dashed: true, label: 'Перемойки', labelDx: 48, labelDy: -10 },
          { id: 'eo1', x1: 624, y1: 160, x2: 750, y2: 218, waypoints: [[638, 160], [638, 218]], dashed: true, label: 'Готово', labelDx: 56, labelDy: 29 },
        ],
      };

    case 'fig08_6_bbw2_materials':
      return {
        name: '8.6 BBW 2 — Учёт расходных материалов',
        width: 900, height: 370,
        nodes: [
          { id: 'f', label: '6. BBW — Учёт расходных материалов', x: 16, y: 12, w: 868, h: 346, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
          { id: 'in_o', label: 'Завершённый заказ-наряд\n(услуги и сохранённые нормы)', x: 300, y: 58, w: 300, h: 62, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10.5 },
          { id: 'calc', label: 'Расчёт расхода материалов', x: 300, y: 160, w: 300, h: 64, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'wh', label: 'Складской учёт материалов', x: 300, y: 268, w: 300, h: 66, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'act_a', label: 'Администратор', x: 90, y: 238, w: 50, h: 86, shape: 'actor', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke },
          { id: 'out_r', label: 'В модуль Отчётность\n(остатки и расхождения)', x: 666, y: 268, w: 190, h: 66, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10 },
        ],
        edges: [
          { id: 'e1', x1: 450, y1: 120, x2: 450, y2: 160, label: 'Нормы заказа', dashed: true },
          { id: 'e2', x1: 450, y1: 224, x2: 450, y2: 268, label: 'Расчётное списание' },
          { id: 'e3', x1: 148, y1: 294, x2: 300, y2: 294, label: 'Поступления и инвентаризация', dashed: true },
          { id: 'e4', x1: 600, y1: 301, x2: 666, y2: 301, label: 'Свод', dashed: true },
        ],
      };

    case 'fig08_7_bbw2_finance':
      return {
        name: '8.7 BBW 2 — Финансовый учёт',
        width: 920, height: 390,
        nodes: [
          { id: 'f', label: '7. BBW — Финансовый учёт', x: 16, y: 12, w: 888, h: 366, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
          { id: 'act_a', label: 'Администратор', x: 96, y: 58, w: 50, h: 84, shape: 'actor', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke },
          { id: 'in_o', label: 'Завершённый заказ-наряд\n(стоимость, услуги, % из версии услуги)', x: 300, y: 66, w: 320, h: 66, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10 },
          { id: 'act_o', label: 'Владелец', x: 774, y: 58, w: 50, h: 84, shape: 'actor', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke },
          { id: 'cash', label: 'Учёт оплат и кассовых смен', x: 72, y: 196, w: 320, h: 72, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'pay', label: 'Расчёт начислений и учёт выплат', x: 528, y: 196, w: 320, h: 72, shape: 'rect', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          { id: 'out_r', label: 'В модуль Отчётность', x: 350, y: 304, w: 220, h: 52, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10.5 },
        ],
        edges: [
          { id: 'e1', x1: 122, y1: 146, x2: 190, y2: 196, label: 'Способ оплаты, чек, сверка', dashed: true },
          { id: 'e2', x1: 230, y1: 196, x2: 146, y2: 146, label: 'Итоги и расхождение смены', dashed: true },
          { id: 'e3', x1: 390, y1: 132, x2: 320, y2: 196, label: 'Стоимость заказа', dashed: true },
          { id: 'e4', x1: 530, y1: 132, x2: 610, y2: 196, label: 'Услуги и % (снимок)', dashed: true },
          { id: 'e5', x1: 794, y1: 146, x2: 730, y2: 196, label: 'Фиксация выплат', dashed: true },
          { id: 'e6', x1: 690, y1: 196, x2: 774, y2: 146, label: 'Суммы начислений', dashed: true },
          { id: 'e7', x1: 232, y1: 268, x2: 350, y2: 330, waypoints: [[232, 330]], label: 'Оплаты и итоги смен', dashed: true },
          { id: 'e8', x1: 688, y1: 268, x2: 570, y2: 330, waypoints: [[688, 330]], label: 'Начисления и выплаты', dashed: true },
        ],
      };

    case 'fig08_8_bbw2_reports':
      return {
        name: '8.8 BBW 2 — Отчётность',
        width: 920, height: 370,
        nodes: [
          { id: 'f', label: '8. BBW — Отчётность', x: 16, y: 12, w: 888, h: 346, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
          { id: 'src1', label: 'Из Планирования:\nзагрузка постов', x: 52, y: 58, w: 260, h: 52, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10 },
          { id: 'src2', label: 'Из Заказов:\nуслуги и перемойки', x: 52, y: 126, w: 260, h: 52, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10 },
          { id: 'src3', label: 'Из Материалов:\nостатки и расхождения', x: 52, y: 194, w: 260, h: 52, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10 },
          { id: 'src4', label: 'Из Финансов:\nвыручка, смены, начисления', x: 52, y: 262, w: 260, h: 52, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, fontSize: 10 },
          { id: 'gen', label: 'Формирование отчётов\n(выручка · загрузка · услуги ·\nперемойки · материалы · выплаты)', x: 430, y: 132, w: 260, h: 106, shape: 'rect', fill: DIAGRAM_PALETTE.moduleFill, stroke: DIAGRAM_PALETTE.moduleStroke, bold: true, fontSize: 10.5 },
          { id: 'act_o', label: 'Владелец', x: 806, y: 140, w: 50, h: 86, shape: 'actor', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke },
        ],
        edges: [
          { id: 'e1', x1: 312, y1: 84, x2: 430, y2: 150, waypoints: [[375, 84], [375, 150]], dashed: true },
          { id: 'e2', x1: 312, y1: 152, x2: 430, y2: 170, waypoints: [[375, 152], [375, 170]], dashed: true },
          { id: 'e3', x1: 312, y1: 220, x2: 430, y2: 196, waypoints: [[375, 220], [375, 196]], dashed: true },
          { id: 'e4', x1: 312, y1: 288, x2: 430, y2: 220, waypoints: [[375, 288], [375, 220]], dashed: true },
          { id: 'e5', x1: 802, y1: 162, x2: 690, y2: 162, label: 'Запрос отчёта за период', dashed: true },
          { id: 'e6', x1: 690, y1: 204, x2: 802, y2: 204, label: 'Готовые отчёты', dashed: true },
        ],
      };

    case 'fig09_deployment': {
      return {
        name: '9. Диаграмма развертывания',
        width: 980, height: 530,
        nodes: [
          { id: 'u', label: 'Устройство пользователя\n(веб-браузер, 4 роли)', x: 16, y: 100, w: 170, h: 120, shape: 'rect', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke, bold: true },
          { id: 'bak', label: 'Внешнее хранилище\nрезервных копий\n(Дамп БД + WAL)', x: 16, y: 290, w: 170, h: 120, shape: 'note', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, bold: true },
          { id: 'kkt', label: 'Внешняя онлайн-касса\n(ручной ввод чека в MVP)', x: 16, y: 440, w: 170, h: 64, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true },
          { id: 'net', label: 'Сеть системы автоматизации автомойки', x: 224, y: 16, w: 740, h: 496, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
          { id: 'pub', label: 'Публичная зона', x: 242, y: 54, w: 280, h: 438, shape: 'group', fill: DIAGRAM_PALETTE.frameInnerFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
          { id: 'priv', label: 'Защищённая зона', x: 542, y: 54, w: 404, h: 438, shape: 'group', fill: DIAGRAM_PALETTE.frameInnerFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
          { id: 'web', label: 'VPS веб-сервера\nNginx (HTTPS / обратный прокси)\nСтатические файлы (HTML/CSS/JS)', x: 262, y: 108, w: 240, h: 200, shape: 'note', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
          {
            id: 'app',
            label: `VPS сервера приложения (Python / Django / Gunicorn)\n\nВеб-интерфейс + 6 модулей BBW:\n${BBW_BLOCKS.map((b) => `${b.num}. ${b.name}`).join('\n')}`,
            x: 564, y: 98, w: 360, h: 218, shape: 'rect', fill: DIAGRAM_PALETTE.moduleFill, stroke: DIAGRAM_PALETTE.moduleStroke, bold: true, fontSize: 10.5,
          },
          { id: 'db', label: 'VPS сервера базы данных\nPostgreSQL 16 (ACID + защита слотов)\nБаза данных автомойки\n(оперативные документы и учётный журнал)', x: 564, y: 344, w: 360, h: 126, shape: 'note', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, bold: true },
        ],
        edges: [
          { id: 'd1', x1: 186, y1: 160, x2: 262, y2: 160, label: 'HTTPS', dashed: true },
          { id: 'd2', x1: 502, y1: 180, x2: 564, y2: 180, label: 'API HTTP', dashed: true },
          { id: 'd3', x1: 744, y1: 316, x2: 744, y2: 344, label: 'SQL Порт 5432', dashed: true },
          { id: 'd4', x1: 564, y1: 396, x2: 186, y2: 350, waypoints: [[360, 396], [360, 350]], label: 'Бэкапы и WAL', dashed: true },
        ],
      };
    }

    case 'fig10_uml_classes': {
      const nodes: DrawioNode[] = [
        { id: 'pkg1', label: 'Клиенты и ТС', x: 14, y: 14, w: 228, h: 486, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
        { id: 'pkg2', label: 'Запись и заказы', x: 256, y: 14, w: 582, h: 486, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
        { id: 'pkg3', label: 'Каталог и посты', x: 912, y: 14, w: 250, h: 486, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
        { id: 'pkg4', label: 'Касса, склад и расчёты', x: 14, y: 522, w: 1148, h: 298, shape: 'group', fill: DIAGRAM_PALETTE.frameFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true },
        ...UML_ENTITIES.map((e) => ({
          id: e.id,
          label: `${e.stereotype ? e.stereotype + '\n' : ''}${e.name}\n──────────\n${e.attributes.join('\n')}`,
          x: e.x,
          y: e.y,
          w: e.w,
          h: 34 + e.attributes.length * 13.5 + (e.stereotype ? 12 : 0),
          shape: 'rect' as NodeShape,
          fill: '#FFFFFF',
          stroke: '#64748B',
          fontSize: 9,
          align: 'left' as const,
        })),
      ];
      const edges: DrawioEdge[] = UML_RELATIONS.map((r, i) => ({
        id: `ur_${i}`,
        source: r.from,
        target: r.to,
        label: `${r.fromCard}:${r.toCard} ${r.label}`,
        endArrow: 'none',
        waypoints: r.waypoints,
        labelDx: r.labelDx,
        labelDy: r.labelDy,
        startDiamond: r.kind === 'comp' ? 'filled' : r.kind === 'aggr' ? 'empty' : undefined,
      }));
      return { name: '10. UML-диаграмма классов', width: 1178, height: 836, nodes, edges };
    }

    case 'fig11_sm_booking':
    case 'fig11_sm_order':
    case 'fig11_sm_shift': {
      const smId = id.replace('fig11_', '');
      const sm = STATE_MACHINES.find((m) => m.id === smId) ?? STATE_MACHINES[0];
      const getBoxSize = (st: { kind: string; label: string }) => {
        if (st.kind === 'start') return { w: 84, h: 42 };
        if (st.label.includes('\n')) return { w: 168, h: 64 };
        if (st.label.length >= 10) return { w: 146, h: 60 };
        return { w: 124, h: 58 };
      };
      const sizeById = new Map(sm.states.map((st) => [st.id, getBoxSize(st)]));
      const maxX = Math.max(880, Math.max(...sm.states.map((s) => s.x + (sizeById.get(s.id)?.w ?? 132) / 2)) + 34);
      const maxY = Math.max(240, Math.max(...sm.states.map((s) => s.y + (sizeById.get(s.id)?.h ?? 60) / 2)) + 48);
      return {
        name: `Состояния: ${sm.objectName}`,
        width: maxX,
        height: maxY,
        nodes: sm.states.map((st) => {
          const sz = sizeById.get(st.id) ?? { w: 132, h: 60 };
          return {
            id: st.id,
            label: st.label,
            x: st.x - sz.w / 2,
            y: st.y - sz.h / 2,
            w: sz.w,
            h: sz.h,
            shape: 'rounded',
            fill: st.kind === 'final' ? DIAGRAM_PALETTE.moduleFill : st.kind === 'warn' ? DIAGRAM_PALETTE.actorFill : st.kind === 'start' ? DIAGRAM_PALETTE.extFill : DIAGRAM_PALETTE.cardFill,
            stroke: DIAGRAM_PALETTE.moduleStroke,
            bold: true,
            fontSize: 11,
          };
        }),
        edges: sm.transitions.map((tr) => {
          const a = sm.states.find((s) => s.id === tr.from);
          const b = sm.states.find((s) => s.id === tr.to);
          const aw = (a ? sizeById.get(a.id)?.w : 124) ?? 124;
          const bw = (b ? sizeById.get(b.id)?.w : 124) ?? 124;
          return {
            id: tr.id,
            x1: a ? a.x + aw / 2 : 0,
            y1: a ? a.y : 0,
            x2: b ? b.x - bw / 2 : 0,
            y2: b ? b.y : 0,
            label: tr.diagramLabel ?? tr.caption,
            labelDy: tr.labelDy ?? -26,
            stroke: DIAGRAM_PALETTE.edge,
          };
        }),
      };
    }

    case 'fig12_accounting_materials':
      return {
        name: '12. Учёт расходных материалов',
        width: 760, height: 400,
        nodes: [
          { id: 's0', label: '', x: 372, y: 14, w: 16, h: 16, shape: 'ellipse', fill: DIAGRAM_PALETTE.textDark, stroke: DIAGRAM_PALETTE.textDark },
          { id: 's1', label: 'На складе (доступно)\nучётный остаток', x: 250, y: 64, w: 260, h: 60, shape: 'stadium', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.moduleStroke, strokeWidth: 1.5, fontColor: DIAGRAM_PALETTE.textDark, bold: true },
          { id: 's2', label: 'Списано по норме\nпо версии услуги заказа', x: 250, y: 178, w: 260, h: 60, shape: 'stadium', fill: DIAGRAM_PALETTE.moduleFill, stroke: DIAGRAM_PALETTE.moduleStroke, strokeWidth: 1.5, fontColor: DIAGRAM_PALETTE.textDark, bold: true },
          { id: 's3', label: 'Недостача / перерасход\nв отчётах владельца (С6)', x: 250, y: 294, w: 260, h: 60, shape: 'stadium', fill: DIAGRAM_PALETTE.actorFill, stroke: DIAGRAM_PALETTE.actorStroke, strokeWidth: 1.4, fontColor: DIAGRAM_PALETTE.textDark, bold: true },
        ],
        edges: [
          { id: 'a0', x1: 380, y1: 30, x2: 380, y2: 64, label: 'Поступление (С5)' },
          { id: 'a1', x1: 380, y1: 124, x2: 380, y2: 178, label: 'Завершение заказа (С1, С2)' },
          { id: 'a2', x1: 250, y1: 94, x2: 250, y2: 208, waypoints: [[112, 94], [112, 208]], label: 'Перемойка (С3, 0 ₽)' },
          { id: 'a3', x1: 510, y1: 208, x2: 510, y2: 94, waypoints: [[642, 208], [642, 94]], label: 'Излишек инвент. (С5)' },
          { id: 'a4', x1: 380, y1: 238, x2: 380, y2: 294, label: 'Расхождение (С5)' },
        ],
      };

    case 'fig13_ui_map': {
      const pos: Record<string, { x: number; y: number; w: number; h: number }> = {
        scr_booking: { x: 20, y: 20, w: 220, h: 158 },
        scr_orders: { x: 290, y: 20, w: 220, h: 158 },
        scr_washer: { x: 560, y: 20, w: 210, h: 158 },
        scr_cash: { x: 20, y: 235, w: 220, h: 158 },
        scr_inventory: { x: 290, y: 235, w: 220, h: 158 },
        scr_reports: { x: 560, y: 235, w: 210, h: 158 },
        scr_catalog: { x: 290, y: 424, w: 220, h: 132 },
      };
      return {
        name: '13. Карта экранов UI',
        width: 960, height: 572,
        nodes: WIREFRAME_SCREENS.map((scr) => ({
          id: scr.id,
          label: `${scr.title}\n(${scr.role})\n────────\n${scr.items.slice(0, 4).join('\n')}`,
          ...pos[scr.id],
          shape: 'rounded',
          fill: DIAGRAM_PALETTE.cardFill,
          stroke: DIAGRAM_PALETTE.cardStroke,
          fontSize: 9.5,
        })),
        edges: [
          { id: 'u1', x1: 240, y1: 99, x2: 290, y2: 99, label: 'Запись' },
          { id: 'u2', x1: 510, y1: 99, x2: 560, y2: 99, label: 'Назначение' },
          { id: 'u3', x1: 400, y1: 178, x2: 130, y2: 235, waypoints: [[400, 205], [130, 205]], label: 'Оплата и чек' },
          { id: 'u4', x1: 665, y1: 178, x2: 400, y2: 235, waypoints: [[665, 205], [400, 205]], label: 'Списание химии' },
          { id: 'u5', x1: 510, y1: 314, x2: 560, y2: 314 },
          { id: 'u6', x1: 240, y1: 314, x2: 665, y2: 393, waypoints: [[265, 314], [265, 398], [665, 398]], label: 'Итоги смены' },
          { id: 'u7', x1: 665, y1: 393, x2: 510, y2: 490, waypoints: [[665, 490]], label: 'Настройка услуг', labelDx: -8 },
        ],
      };
    }

    case 'fig16_teams': {
      const nodes: DrawioNode[] = [
        { id: 'pm', label: 'Руководитель проекта / системный аналитик\nФормирует требования, приоритеты и принимает результаты', x: 240, y: 16, w: 500, h: 64, shape: 'rect', fill: DIAGRAM_PALETTE.frameInnerFill, stroke: DIAGRAM_PALETTE.frameStroke, bold: true, fontSize: 10.5 },
        ...TEAM_UNITS.map((t, idx) => ({
          id: t.id,
          label: `${t.name} (${t.size})\n${t.shortTitle}`,
          x: idx === 0 ? 36 : 524,
          y: 122,
          w: 420,
          h: 54,
          shape: 'rect' as NodeShape,
          fill: DIAGRAM_PALETTE.actorFill,
          stroke: DIAGRAM_PALETTE.actorStroke,
          bold: true,
          fontSize: 11,
        })),
        ...TEAM_UNITS.flatMap((t, tIdx) => {
          const blocks = BBW_BLOCKS.filter((b) => t.ownedBlocks.includes(b.id));
          return blocks.map((blk, bIdx) => ({
            id: `tb_${blk.id}`,
            label: `${blk.num}. ${blk.name}`,
            x: (tIdx === 0 ? 48 : 536),
            y: 192 + bIdx * 48,
            w: 396,
            h: 38,
            shape: 'rect' as NodeShape,
            fill: DIAGRAM_PALETTE.moduleFill,
            stroke: DIAGRAM_PALETTE.moduleStroke,
            bold: true,
            fontSize: 10.5,
          }));
        }),
        ...SHARED_SPECIALISTS.map((sp, i) => ({
          id: `sp_${i}`,
          label: `${sp.role}\n${sp.desc.split(':')[0].trim()}`,
          x: 28 + i * 314,
          y: 356,
          w: 296,
          h: 58,
          shape: 'rect' as NodeShape,
          fill: DIAGRAM_PALETTE.extFill,
          stroke: DIAGRAM_PALETTE.extStroke,
          bold: false,
          fontSize: 9.8,
        })),
      ];
      return {
        name: '16. Организация команд',
        width: 980, height: 444,
        nodes,
        edges: [
          { id: 't1', x1: 390, y1: 80, x2: 246, y2: 122, waypoints: [[390, 100], [246, 100]], label: 'Приоритеты' },
          { id: 't2', x1: 590, y1: 80, x2: 734, y2: 122, waypoints: [[590, 100], [734, 100]], label: 'Приоритеты' },
        ],
      };
    }

    case 'fig17_roadmap':
      return {
        name: '17. План внедрения',
        width: 1120, height: 390,
        nodes: [
          ...MILESTONES.map((ms, i) => ({
            id: ms.id,
            label: [...wrapTextLines(ms.plateau, 20, 2), ms.timeframe].join('\n'),
            x: 16 + i * 184,
            y: 36,
            w: 162,
            h: 74,
            shape: 'rect' as NodeShape,
            fill: ms.isMvp ? DIAGRAM_PALETTE.moduleFill : DIAGRAM_PALETTE.frameFill,
            stroke: ms.isMvp ? DIAGRAM_PALETTE.moduleStroke : DIAGRAM_PALETTE.frameStroke,
            strokeWidth: ms.isMvp ? 1.8 : 1.1,
            bold: true,
            fontSize: 9.8,
          })),
          { id: 'v1', label: 'Версия 1.0 · MVP (1–2 мес.)\nКаталог и версии услуг\nОнлайн-запись и 4 поста\nЗаказы, перемойки, смены, склад', x: 140, y: 148, w: 260, h: 108, shape: 'rounded', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, fontSize: 10 },
          { id: 'v2', label: 'Версия 1.1 · Подготовка (3 мес.)\nТесты C1–C6 и 10 сессий\nПроверка 4 ролей\nNginx, PostgreSQL, WAL', x: 430, y: 148, w: 260, h: 108, shape: 'rounded', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, fontSize: 10 },
          { id: 'v3', label: 'Версия 1.2 · Пилот (4 мес.)\nЗапуск на 1 автомойке\nОбучение и сбор правок\nПлан версии 2.0', x: 720, y: 148, w: 260, h: 108, shape: 'rounded', fill: DIAGRAM_PALETTE.cardFill, stroke: DIAGRAM_PALETTE.cardStroke, fontSize: 10 },
          { id: 'v4', label: 'Версия 2.0 · После MVP: сеть точек · лояльность · дозаторы · мобильное приложение', x: 140, y: 290, w: 840, h: 56, shape: 'rect', fill: DIAGRAM_PALETTE.extFill, stroke: DIAGRAM_PALETTE.extStroke, dashed: true, bold: true, fontSize: 10.5 },
        ],
        edges: MILESTONES.slice(0, -1).map((ms, i) => ({
          id: `rm_${i}`,
          x1: 16 + i * 184 + 162,
          y1: 73,
          x2: 16 + (i + 1) * 184,
          y2: 73,
          stroke: DIAGRAM_PALETTE.edge,
        })),
      };

    default:
      throw new Error(`Неизвестный идентификатор диаграммы: ${id}`);
  }
}

export function getDrawioSpec(id: DrawioDiagramId): DrawioSpec {
  return buildDrawioSpec(id);
}

export function getDiagramDrawioXml(id: DrawioDiagramId): string {
  return specToDrawioXml(buildDrawioSpec(id));
}

export function getDiagramSvgString(id: DrawioDiagramId): { svg: string; width: number; height: number } {
  return specToSvgString(buildDrawioSpec(id));
}

export function downloadDrawioDiagram(id: DrawioDiagramId): void {
  const entry = DIAGRAM_CATALOG.find((d) => d.id === id);
  const xml = getDiagramDrawioXml(id);
  downloadTextFile(xml, entry?.filename ?? `${id}.drawio`, 'application/xml;charset=utf-8');
}
