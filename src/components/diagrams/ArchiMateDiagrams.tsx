import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  BBW_BLOCKS,
  DEPLOYMENT_NODES,
  MILESTONES,
  SCENARIO_BLOCK_MAPPING,
  SECTION8_BOUNDARIES,
  SECTION8_DRAFT_AUDITS,
  SHARED_SPECIALISTS,
  TEAM_UNITS,
  WEB_UI_MODULE,
} from '../../data/fssData';
import type { DraftDiagramAudit } from '../../types/fss';
import { DiagramToolbar } from '../DiagramToolbar';
import {
  DIAGRAM_PALETTE,
  getDrawioSpec,
  type DrawioDiagramId,
} from '../../utils/drawioExport';

function StickActor({ x, y, label, sub }: { x: number; y: number; label: string; sub?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={14} fill={DIAGRAM_PALETTE.actorFill} stroke={DIAGRAM_PALETTE.actorStroke} strokeWidth={1.2} />
      <line x1={x} y1={y + 14} x2={x} y2={y + 46} stroke={DIAGRAM_PALETTE.actorStroke} strokeWidth={1.4} />
      <line x1={x - 18} y1={y + 24} x2={x + 18} y2={y + 24} stroke={DIAGRAM_PALETTE.actorStroke} strokeWidth={1.4} />
      <line x1={x} y1={y + 46} x2={x - 15} y2={y + 70} stroke={DIAGRAM_PALETTE.actorStroke} strokeWidth={1.4} />
      <line x1={x} y1={y + 46} x2={x + 15} y2={y + 70} stroke={DIAGRAM_PALETTE.actorStroke} strokeWidth={1.4} />
      <text x={x} y={y + 88} textAnchor="middle" fontSize={12} fontWeight={600} fill={DIAGRAM_PALETTE.textDark}>
        {label}
      </text>
      {sub && (
        <text x={x} y={y + 102} textAnchor="middle" fontSize={10} fill="#55534D">
          {sub}
        </text>
      )}
    </g>
  );
}

function ArtifactDoc({ x, y, w, h, title, sub }: { x: number; y: number; w: number; h: number; title: string; sub?: string }) {
  const fold = 10;
  return (
    <g>
      <path
        d={`M ${x} ${y} L ${x + w - fold} ${y} L ${x + w} ${y + fold} L ${x + w} ${y + h} L ${x} ${y + h} Z`}
        fill="#FFFFFF"
        stroke="#94A3B8"
        strokeWidth={1}
      />
      <path d={`M ${x + w - fold} ${y} L ${x + w - fold} ${y + fold} L ${x + w} ${y + fold}`} fill="#F1F5F9" stroke="#94A3B8" strokeWidth={1} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 2 : h / 2 + 4)} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="#1E293B">
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontSize={9.5} fill="#475569">
          {sub}
        </text>
      )}
    </g>
  );
}

function DraftComparisonBlock({
  audit,
  showDraft,
}: {
  audit: DraftDiagramAudit;
  showDraft: boolean;
}) {
  return (
    <div className="mt-3 space-y-3">
      {showDraft && (
        <div className="overflow-hidden rounded-md border border-[#E4E2DC] bg-[#FAF9F5] p-3">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[#66645D]">
            Ваш исходный PNG из черновика ({audit.figNum})
          </div>
          <img
            src={audit.draftImagePath}
            alt={`Исходный черновик: ${audit.title}`}
            className="mx-auto max-h-[420px] w-auto rounded border border-[#E4E2DC] bg-white object-contain"
          />
        </div>
      )}

      <div className="grid gap-3 rounded-md border border-[#E4E2DC] bg-[#FAF9F5] p-3.5 text-[12px] md:grid-cols-2">
        <div>
          <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-[#BE123C]">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>Что было не так в черновике</span>
          </div>
          <ul className="space-y-1 text-[#3D3B36]">
            {audit.flaws.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-[#15803D]">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
            <span>Что исправлено в новой версии</span>
          </div>
          <ul className="space-y-1 text-[#3D3B36]">
            {audit.fixes.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function renderMultiline(
  text: string,
  cx: number,
  cy: number,
  fontSize: number,
  fill: string,
  bold?: boolean,
  anchor: 'middle' | 'start' = 'middle'
) {
  const lines = text.split('\n');
  const lh = fontSize * 1.28;
  const startY = cy - ((lines.length - 1) * lh) / 2 + fontSize * 0.35;
  return lines.map((ln, i) => (
    <text
      key={i}
      x={cx}
      y={startY + i * lh}
      textAnchor={anchor}
      fontSize={fontSize}
      fontWeight={bold ? 700 : 400}
      fill={fill}
      fontFamily="IBM Plex Sans, Arial, sans-serif"
    >
      {ln}
    </text>
  ));
}

function SvgPreviewFromSpec({ diagramId, alt }: { diagramId: DrawioDiagramId; alt: string }) {
  const spec = useMemo(() => getDrawioSpec(diagramId), [diagramId]);
  const nodeMap = useMemo(() => new Map(spec.nodes.map((n) => [n.id, n])), [spec]);
  const markerId = `spec_m_${diagramId}`;

  return (
    <div className="diagram-scroll overflow-x-auto">
      <svg
        data-diagram-id={diagramId}
        viewBox={`0 0 ${spec.width} ${spec.height}`}
        className="min-w-[700px] w-full rounded border border-[#E4E2DC] bg-white"
        role="img"
        aria-label={alt}
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={DIAGRAM_PALETTE.edge} />
          </marker>
          <marker
            id={`${markerId}_open`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 9 5 L 0 9" fill="none" stroke={DIAGRAM_PALETTE.edge} strokeWidth="1.5" />
          </marker>
        </defs>
        <rect x={0} y={0} width={spec.width} height={spec.height} fill="#FFFFFF" />

        {spec.nodes.map((n) => {
          const sw = n.strokeWidth ?? 1.1;
          const dash = n.dashed ? '5 3' : undefined;
          if (n.shape === 'actor') {
            const cx = n.x + n.w / 2;
            const top = n.y + 8;
            return (
              <g key={n.id}>
                <circle cx={cx} cy={top + 8} r={11} fill={n.fill} stroke={n.stroke} strokeWidth={1.3} />
                <line x1={cx} y1={top + 19} x2={cx} y2={top + 46} stroke={n.stroke} strokeWidth={1.3} />
                <line x1={cx - 16} y1={top + 28} x2={cx + 16} y2={top + 28} stroke={n.stroke} strokeWidth={1.3} />
                <line x1={cx} y1={top + 46} x2={cx - 13} y2={top + 66} stroke={n.stroke} strokeWidth={1.3} />
                <line x1={cx} y1={top + 46} x2={cx + 13} y2={top + 66} stroke={n.stroke} strokeWidth={1.3} />
                {renderMultiline(n.label, cx, top + 82, n.fontSize ?? 11, n.fontColor ?? DIAGRAM_PALETTE.textDark, true)}
              </g>
            );
          }
          if (n.shape === 'ellipse') {
            return (
              <g key={n.id}>
                <ellipse
                  cx={n.x + n.w / 2}
                  cy={n.y + n.h / 2}
                  rx={n.w / 2}
                  ry={n.h / 2}
                  fill={n.fill}
                  stroke={n.stroke}
                  strokeWidth={sw}
                />
                {renderMultiline(n.label, n.x + n.w / 2, n.y + n.h / 2, n.fontSize ?? 10, n.fontColor ?? DIAGRAM_PALETTE.textDark, n.bold)}
              </g>
            );
          }
          if (n.shape === 'group') {
            return (
              <g key={n.id}>
                <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={3} fill={n.fill} stroke={n.stroke} strokeWidth={sw} strokeDasharray={dash} />
                {renderMultiline(n.label, n.x + n.w / 2, n.y + 18, n.fontSize ?? 12, n.fontColor ?? DIAGRAM_PALETTE.textDark, true)}
              </g>
            );
          }
          if (n.shape === 'note') {
            const f = 10;
            const d = `M ${n.x} ${n.y} L ${n.x + n.w - f} ${n.y} L ${n.x + n.w} ${n.y + f} L ${n.x + n.w} ${n.y + n.h} L ${n.x} ${n.y + n.h} Z`;
            return (
              <g key={n.id}>
                <path d={d} fill={n.fill} stroke={n.stroke} strokeWidth={sw} />
                <path d={`M ${n.x + n.w - f} ${n.y} L ${n.x + n.w - f} ${n.y + f} L ${n.x + n.w} ${n.y + f}`} fill="#F1F5F9" stroke={n.stroke} strokeWidth={1} />
                {renderMultiline(n.label, n.x + n.w / 2, n.y + n.h / 2, n.fontSize ?? 9.5, n.fontColor ?? DIAGRAM_PALETTE.textDark, n.bold)}
              </g>
            );
          }
          const rx = n.shape === 'stadium' ? n.h / 2 : n.shape === 'rounded' ? 10 : 2;
          const textAnchor = n.align === 'left' ? 'start' : 'middle';
          const tx = n.align === 'left' ? n.x + 10 : n.x + n.w / 2;
          return (
            <g key={n.id}>
              <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={rx} fill={n.fill} stroke={n.stroke} strokeWidth={sw} strokeDasharray={dash} />
              {renderMultiline(n.label, tx, n.y + n.h / 2, n.fontSize ?? 11, n.fontColor ?? DIAGRAM_PALETTE.textDark, n.bold, textAnchor)}
            </g>
          );
        })}

        {spec.edges.map((e) => {
          const s = e.source ? nodeMap.get(e.source) : undefined;
          const t = e.target ? nodeMap.get(e.target) : undefined;
          const sx = e.x1 ?? (s ? s.x + s.w / 2 : 0);
          const sy = e.y1 ?? (s ? s.y + s.h / 2 : 0);
          const tx = e.x2 ?? (t ? t.x + t.w / 2 : 0);
          const ty = e.y2 ?? (t ? t.y + t.h / 2 : 0);
          const pts: [number, number][] = [[sx, sy], ...(e.waypoints ?? []), [tx, ty]];
          const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${Math.round(x)} ${Math.round(y)}`).join(' ');
          const midIdx = Math.floor(pts.length / 2);
          const lx = (pts[midIdx - 1][0] + pts[midIdx][0]) / 2 + (e.labelDx ?? 0);
          const ly = (pts[midIdx - 1][1] + pts[midIdx][1]) / 2 + (e.labelDy ?? 0);
          const labelLines = e.label ? e.label.split('\n') : [];
          const maxChars = labelLines.reduce((m, sLine) => Math.max(m, sLine.length), 0);
          const labelW = labelLines.length > 0 ? Math.min(260, Math.max(54, maxChars * 5.6 + 12)) : 0;
          const labelLh = 11.5;
          const labelH = labelLines.length * labelLh + 2;
          const labelStartY = ly - ((labelLines.length - 1) * labelLh) / 2 + 3.2;
          const markerEnd =
            e.endArrow === 'none'
              ? undefined
              : e.endArrow === 'open'
                ? `url(#${markerId}_open)`
                : `url(#${markerId})`;

          return (
            <g key={e.id}>
              <path
                d={d}
                fill="none"
                stroke={e.stroke ?? DIAGRAM_PALETTE.edge}
                strokeWidth={1.2}
                strokeDasharray={e.dashed ? '4 3' : undefined}
                markerEnd={markerEnd}
              />
              {labelLines.length > 0 && (
                <>
                  <rect
                    x={lx - labelW / 2}
                    y={ly - labelH / 2}
                    width={labelW}
                    height={labelH}
                    rx={2}
                    fill="#FFFFFF"
                    fillOpacity={0.94}
                  />
                  {labelLines.map((ln, li) => (
                    <text
                      key={li}
                      x={lx}
                      y={labelStartY + li * labelLh}
                      textAnchor="middle"
                      fontSize={9.5}
                      fill={DIAGRAM_PALETTE.textMuted}
                      fontFamily="IBM Plex Sans, Arial, sans-serif"
                    >
                      {ln}
                    </text>
                  ))}
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ContextDiagram() {
  const [showDraft, setShowDraft] = useState(false);
  const audit = SECTION8_DRAFT_AUDITS.find((a) => a.id === 'fig08_1_context')!;

  return (
    <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
        <div>
          <h3 className="font-display text-[15px] font-semibold text-[#1A1916]">
            8.1. Контекстная диаграмма (Рисунок 1)
          </h3>
          <p className="text-[12.5px] text-[#55534D]">
            Исправленная версия: разделены потоки выплат/отчётов владельца, уточнён канал уведомлений и выделена внешняя онлайн-касса.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowDraft((v) => !v)}
            className="whitespace-nowrap rounded border border-[#E4E2DC] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#4C4A45] hover:bg-[#EEEDE7]"
          >
            {showDraft ? 'Скрыть оригинал PNG' : 'Сравнить с оригиналом'}
          </button>
          <DiagramToolbar diagramId="fig08_1_context" fileBase="08_1_Kontekstnaya_diagramma" />
        </div>
      </div>

      <div className="diagram-scroll overflow-x-auto">
        <svg
          data-diagram-id="fig08_1_context"
          viewBox="0 0 920 356"
          className="min-w-[740px] w-full"
          role="img"
          aria-label="Контекстная диаграмма автомойки"
        >
          <defs>
            <marker id="polArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
            </marker>
          </defs>

          <rect x={265} y={18} width={390} height={310} rx={3} fill={DIAGRAM_PALETTE.frameFill} stroke={DIAGRAM_PALETTE.frameStroke} strokeWidth={1.2} />
          <text x={460} y={38} textAnchor="middle" fontSize={12} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
            Граница информационной системы
          </text>

          <StickActor x={72} y={56} label="Клиент" />
          <StickActor x={72} y={208} label="Администратор" />

          <rect x={315} y={96} width={290} height={154} rx={3} fill={DIAGRAM_PALETTE.moduleFill} stroke={DIAGRAM_PALETTE.moduleStroke} strokeWidth={1.3} />
          <text x={460} y={156} textAnchor="middle" fontSize={16} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
            Система автоматизации
          </text>
          <text x={460} y={178} textAnchor="middle" fontSize={16} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
            работы автомойки
          </text>
          <text x={460} y={202} textAnchor="middle" fontSize={11} fill={DIAGRAM_PALETTE.textMuted}>
            4 поста · 4 роли · MVP
          </text>

          <StickActor x={845} y={56} label="Мойщик" />
          <StickActor x={845} y={208} label="Владелец" />

          {/* External Cashbox separated visually from human actors */}
          <rect x={16} y={306} width={220} height={42} rx={3} fill="#F1F5F9" stroke="#64748B" strokeWidth={1.1} strokeDasharray="4 3" />
          <text x={126} y={324} textAnchor="middle" fontSize={10.5} fontWeight={600} fill="#334155">Внешняя онлайн-касса (54-ФЗ)</text>
          <text x={126} y={338} textAnchor="middle" fontSize={9.2} fill="#64748B">вне прямой интеграции MVP</text>

          {/* Client */}
          <line x1={96} y1={76} x2={315} y2={122} stroke="#334155" strokeWidth={1} strokeDasharray="4 3" markerEnd="url(#polArrow)" />
          <text x={200} y={92} textAnchor="middle" fontSize={9.8} fill="#334155">Запись и выбор услуг</text>
          <line x1={315} y1={146} x2={96} y2={106} stroke="#334155" strokeWidth={1} strokeDasharray="4 3" markerEnd="url(#polArrow)" />
          <text x={198} y={142} textAnchor="middle" fontSize={9.2} fill="#334155">Уведомления (внутр. канал MVP)</text>

          {/* Admin */}
          <line x1={96} y1={224} x2={315} y2={182} stroke="#334155" strokeWidth={1} strokeDasharray="4 3" markerEnd="url(#polArrow)" />
          <text x={202} y={196} textAnchor="middle" fontSize={9.5} fill="#334155">Приём, оплаты, чек, склад</text>
          <line x1={315} y1={206} x2={96} y2={248} stroke="#334155" strokeWidth={1} strokeDasharray="4 3" markerEnd="url(#polArrow)" />
          <text x={204} y={242} textAnchor="middle" fontSize={9.5} fill="#334155">Посты, итоги смены, остатки</text>
          <line x1={98} y1={284} x2={114} y2={306} stroke="#64748B" strokeWidth={1} strokeDasharray="3 3" markerEnd="url(#polArrow)" />
          <text x={156} y={300} textAnchor="start" fontSize={9} fill="#64748B">чек вручную</text>

          {/* Washer */}
          <line x1={605} y1={126} x2={820} y2={78} stroke="#334155" strokeWidth={1} strokeDasharray="4 3" markerEnd="url(#polArrow)" />
          <text x={712} y={96} textAnchor="middle" fontSize={9.8} fill="#334155">Назначенные работы</text>
          <line x1={820} y1={108} x2={605} y2={150} stroke="#334155" strokeWidth={1} strokeDasharray="4 3" markerEnd="url(#polArrow)" />
          <text x={714} y={144} textAnchor="middle" fontSize={9.8} fill="#334155">Старт и завершение работ</text>

          {/* Owner */}
          <line x1={820} y1={226} x2={605} y2={188} stroke="#334155" strokeWidth={1} strokeDasharray="4 3" markerEnd="url(#polArrow)" />
          <text x={714} y={198} textAnchor="middle" fontSize={9.3} fill="#334155">Версии услуг и фиксация выплат</text>
          <line x1={605} y1={212} x2={820} y2={252} stroke="#334155" strokeWidth={1} strokeDasharray="4 3" markerEnd="url(#polArrow)" />
          <text x={712} y={248} textAnchor="middle" fontSize={9.5} fill="#334155">Отчёты и начисления</text>
        </svg>
      </div>

      <DraftComparisonBlock audit={audit} showDraft={showDraft} />
    </div>
  );
}

export function BbwDiagram() {
  const [showBbw1Draft, setShowBbw1Draft] = useState(false);
  const [selectedBbw2, setSelectedBbw2] = useState<DrawioDiagramId>('fig08_3_bbw2_client');
  const [showBbw2Draft, setShowBbw2Draft] = useState(false);
  const [showAllBbw2, setShowAllBbw2] = useState(false);

  const bbw1Audit = SECTION8_DRAFT_AUDITS.find((a) => a.id === 'fig08_2_bbw1')!;
  const bbw2Audits = SECTION8_DRAFT_AUDITS.slice(2);
  const activeBbw2Audit = bbw2Audits.find((a) => a.id === selectedBbw2) ?? bbw2Audits[0];

  return (
    <div className="space-y-5">
      {/* 8.2 BBW 1 — GorevMA's exact 6 modules + Web UI */}
      <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-display text-[15px] font-semibold text-[#1A1916]">
              8.2. Building Block View — 1 уровень (Рисунок 2)
            </h3>
            <p className="text-[12px] text-[#66645D]">
              Пользовательский веб-интерфейс и 6 логических модулей. Добавлены все пропущенные связи (интерфейс → 3 нижних модуля, клиентское ↔ заказы, планирование → отчётность).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowBbw1Draft((v) => !v)}
              className="whitespace-nowrap rounded border border-[#E4E2DC] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#4C4A45] hover:bg-[#EEEDE7]"
            >
              {showBbw1Draft ? 'Скрыть оригинал PNG' : 'Сравнить с оригиналом'}
            </button>
            <DiagramToolbar diagramId="fig08_2_bbw1" fileBase="08_2_BBW_1_uroven" />
          </div>
        </div>

        <SvgPreviewFromSpec
          diagramId="fig08_2_bbw1"
          alt="BBW 1 уровень — 6 функциональных модулей и веб-интерфейс"
        />

        <DraftComparisonBlock audit={bbw1Audit} showDraft={showBbw1Draft} />
      </div>

      {/* 8.3 BBW 2 — All 6 module decompositions (Figs 3–8) */}
      <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-[15px] font-semibold text-[#1A1916]">
              8.3. Building Block View — 2 уровень (Рисунки 3–8)
            </h3>
            <p className="text-[12px] text-[#66645D]">
              Исправленная декомпозиция каждого из 6 модулей. Выберите модуль или откройте все 6 схем сразу.
            </p>
          </div>
          <div className="inline-flex shrink-0 self-start rounded-md border border-[#E4E2DC] bg-[#F7F6F2] p-0.5 text-[12px]">
            <button
              type="button"
              onClick={() => setShowAllBbw2(false)}
              className={`rounded-[4px] px-3 py-1 font-medium ${!showAllBbw2 ? 'bg-[#1A1916] text-white' : 'text-[#55534D]'}`}
            >
              По одному
            </button>
            <button
              type="button"
              onClick={() => setShowAllBbw2(true)}
              className={`rounded-[4px] px-3 py-1 font-medium ${showAllBbw2 ? 'bg-[#1A1916] text-white' : 'text-[#55534D]'}`}
            >
              Все 6 схем
            </button>
          </div>
        </div>

        {!showAllBbw2 ? (
          <div>
            <div className="mb-3 flex flex-wrap gap-1.5">
              {bbw2Audits.map((aud, i) => (
                <button
                  key={aud.id}
                  type="button"
                  onClick={() => setSelectedBbw2(aud.id as DrawioDiagramId)}
                  className={`rounded-md border px-2.5 py-1.5 text-[12px] font-medium ${
                    aud.id === activeBbw2Audit.id
                      ? 'border-[#1A1916] bg-[#1A1916] text-white'
                      : 'border-[#E4E2DC] bg-white text-[#4C4A45] hover:bg-[#EEEDE7]'
                  }`}
                >
                  <span className="mr-1 font-mono opacity-80">Рис. {i + 3}</span>
                  <span>{aud.title.replace('BBW 2 — ', '')}</span>
                </button>
              ))}
            </div>

            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-[13.5px] font-semibold text-[#1A1916]">
                {activeBbw2Audit.figNum} — {activeBbw2Audit.title}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowBbw2Draft((v) => !v)}
                  className="whitespace-nowrap rounded border border-[#E4E2DC] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#4C4A45] hover:bg-[#EEEDE7]"
                >
                  {showBbw2Draft ? 'Скрыть оригинал PNG' : 'Сравнить с оригиналом'}
                </button>
                <DiagramToolbar diagramId={activeBbw2Audit.id as DrawioDiagramId} />
              </div>
            </div>

            <SvgPreviewFromSpec
              diagramId={activeBbw2Audit.id as DrawioDiagramId}
              alt={`${activeBbw2Audit.figNum} — ${activeBbw2Audit.title}`}
            />
            <DraftComparisonBlock audit={activeBbw2Audit} showDraft={showBbw2Draft} />
          </div>
        ) : (
          <div className="space-y-6">
            {bbw2Audits.map((aud) => (
              <div key={aud.id} className="border-t border-[#E4E2DC] pt-4 first:border-t-0 first:pt-0">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[13.5px] font-semibold text-[#1A1916]">
                    {aud.figNum} — {aud.title}
                  </div>
                  <DiagramToolbar diagramId={aud.id as DrawioDiagramId} compact />
                </div>
                <SvgPreviewFromSpec diagramId={aud.id as DrawioDiagramId} alt={aud.title} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 8.4 Table 1 — Responsibility and I/O */}
      <div className="overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
        <div className="border-b border-[#E4E2DC] bg-[#FAF9F5] px-4 py-2.5 text-[13px] font-semibold text-[#1A1916]">
          8.4. Таблица 1 — Ответственность и интерфейсы модулей
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[#E4E2DC] text-[11.5px] text-[#55534D]">
                <th className="px-4 py-2.5 font-semibold">Модуль / элемент</th>
                <th className="px-4 py-2.5 font-semibold">Ответственность</th>
                <th className="px-4 py-2.5 font-semibold">Входные и выходные данные</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EFEA]">
              <tr className="bg-[#FAF9F5]/60">
                <td className="px-4 py-2.5 font-semibold text-[#1A1916]">{WEB_UI_MODULE.name}</td>
                <td className="px-4 py-2.5 text-[#3D3B36]">{WEB_UI_MODULE.responsibility}</td>
                <td className="px-4 py-2.5 text-[#4C4A45]">
                  <div><strong className="font-semibold text-[#1A1916]">Вход:</strong> {WEB_UI_MODULE.inputData}</div>
                  <div className="mt-0.5"><strong className="font-semibold text-[#1A1916]">Выход:</strong> {WEB_UI_MODULE.outputData}</div>
                </td>
              </tr>
              {BBW_BLOCKS.map((b) => (
                <tr key={b.id}>
                  <td className="px-4 py-2.5 font-semibold text-[#1A1916]">
                    {b.num}. {b.name}
                  </td>
                  <td className="px-4 py-2.5 text-[#3D3B36]">{b.responsibility}</td>
                  <td className="px-4 py-2.5 text-[#4C4A45]">
                    <div><strong className="font-semibold text-[#1A1916]">Вход:</strong> {b.inputData}</div>
                    <div className="mt-0.5"><strong className="font-semibold text-[#1A1916]">Выход:</strong> {b.outputData}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 8.5 Table 2 — Mapping 15 scenario tags to 6 modules */}
      <div className="overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
        <div className="border-b border-[#E4E2DC] bg-[#FAF9F5] px-4 py-2.5 text-[13px] font-semibold text-[#1A1916]">
          8.5. Таблица 2 — Соответствие 15 функциональных блоков раздела 6 шести модулям BBW
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[#E4E2DC] text-[11.5px] text-[#55534D]">
                <th className="px-4 py-2 font-semibold">№</th>
                <th className="px-4 py-2 font-semibold">Блок в скобках (раздел 6)</th>
                <th className="px-4 py-2 font-semibold">Модуль BBW</th>
                <th className="px-4 py-2 font-semibold">Сценарии</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EFEA]">
              {SCENARIO_BLOCK_MAPPING.map((row, idx) => (
                <tr key={row.scenarioTag}>
                  <td className="px-4 py-2 font-mono text-[11.5px] text-[#0369A1]">{idx + 1}</td>
                  <td className="px-4 py-2 font-medium text-[#1A1916]">{row.scenarioTag}</td>
                  <td className="px-4 py-2 text-[#3D3B36]">{row.moduleName}</td>
                  <td className="whitespace-nowrap px-4 py-2 font-mono text-[12px] text-[#55534D]">{row.scenarios}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 8.6 Accepted architectural boundaries */}
      <div className="rounded-lg border border-[#E4E2DC] bg-white p-5">
        <h3 className="font-display text-[15px] font-semibold text-[#1A1916]">
          8.6. Принятые архитектурные границы
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SECTION8_BOUNDARIES.map((b) => (
            <div key={b.title} className="rounded-md border border-[#E4E2DC] bg-[#FAF9F5] p-3.5">
              <div className="text-[13px] font-semibold text-[#1A1916]">{b.title}</div>
              <p className="mt-1 text-[12px] leading-relaxed text-[#4C4A45]">{b.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DeploymentDiagram() {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-[13px] text-[#4C4A45]">
            Для MVP веб-сервер (публичная зона), сервер приложения Django (6 модулей BBW и веб-интерфейс) и PostgreSQL (защищённая зона) разделены с внешним хранилищем резервных копий и архива WAL.
          </p>
          <DiagramToolbar diagramId="fig09_deployment" fileBase="09_Razvertyvanie" />
        </div>

        <div className="diagram-scroll overflow-x-auto">
          <svg
            data-diagram-id="fig09_deployment"
            viewBox="0 0 980 540"
            className="min-w-[820px] w-full"
            role="img"
            aria-label="Диаграмма развертывания автомойки"
          >
            <defs>
              <marker id="depA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
              </marker>
            </defs>

            <rect x={14} y={96} width={170} height={140} rx={2} fill={DIAGRAM_PALETTE.actorFill} stroke={DIAGRAM_PALETTE.actorStroke} strokeWidth={1.2} />
            <text x={99} y={114} textAnchor="middle" fontSize={11} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
              Устройство пользователя
            </text>
            <rect x={30} y={128} width={138} height={92} rx={2} fill="#FFFFFF" stroke={DIAGRAM_PALETTE.actorStroke} strokeWidth={0.9} />
            <rect x={42} y={140} width={114} height={68} rx={2} fill={DIAGRAM_PALETTE.moduleFill} stroke={DIAGRAM_PALETTE.moduleStroke} strokeWidth={1} />
            <text x={99} y={160} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={DIAGRAM_PALETTE.textDark}>Веб-интерфейс</text>
            <text x={99} y={176} textAnchor="middle" fontSize={9} fill={DIAGRAM_PALETTE.textMuted}>Браузер</text>
            <text x={99} y={192} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={DIAGRAM_PALETTE.textDark}>4 роли</text>

            <rect x={14} y={310} width={170} height={122} rx={2} fill={DIAGRAM_PALETTE.extFill} stroke={DIAGRAM_PALETTE.extStroke} strokeWidth={1.2} />
            <text x={99} y={329} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
              Внешнее хранилище
            </text>
            <text x={99} y={342} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
              резервных копий
            </text>
            <ArtifactDoc x={28} y={352} w={142} h={30} title="Резервная копия БД" />
            <ArtifactDoc x={28} y={390} w={142} h={30} title="Архив WAL" />

            <rect x={14} y={454} width={170} height={58} rx={2} fill={DIAGRAM_PALETTE.extFill} stroke={DIAGRAM_PALETTE.extStroke} strokeDasharray="4 3" />
            <text x={99} y={479} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={DIAGRAM_PALETTE.textDark}>Внешняя онлайн-касса</text>
            <text x={99} y={495} textAnchor="middle" fontSize={9.5} fill={DIAGRAM_PALETTE.textMuted}>Ручная фиксация чека (MVP)</text>

            <rect x={230} y={18} width={734} height={500} rx={3} fill={DIAGRAM_PALETTE.frameFill} stroke={DIAGRAM_PALETTE.frameStroke} strokeWidth={1.2} />
            <text x={597} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
              Сеть системы автоматизации автомойки
            </text>

            <rect x={248} y={54} width={285} height={445} rx={2} fill={DIAGRAM_PALETTE.frameInnerFill} stroke={DIAGRAM_PALETTE.frameStroke} strokeWidth={1} />
            <text x={390} y={73} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={DIAGRAM_PALETTE.textDark}>
              Публичная зона
            </text>
            <rect x={266} y={96} width={249} height={240} rx={2} fill="#FFFFFF" stroke={DIAGRAM_PALETTE.cardStroke} strokeWidth={1.2} />
            <text x={390} y={118} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
              VPS веб-сервера
            </text>
            <ArtifactDoc x={284} y={136} w={212} h={54} title="Nginx" sub="Веб-сервер и обратный прокси" />
            <ArtifactDoc x={284} y={204} w={212} h={46} title="Статические файлы" sub="HTML · CSS · Bootstrap · JS" />
            <ArtifactDoc x={284} y={264} w={212} h={46} title="Маршрутизация API" sub="Прокси к приложению" />

            <rect x={552} y={54} width={394} height={445} rx={2} fill={DIAGRAM_PALETTE.frameInnerFill} stroke={DIAGRAM_PALETTE.frameStroke} strokeWidth={1} />
            <text x={749} y={73} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={DIAGRAM_PALETTE.textDark}>
              Защищённая зона
            </text>

            <rect x={570} y={92} width={358} height={224} rx={2} fill="#FFFFFF" stroke={DIAGRAM_PALETTE.cardStroke} strokeWidth={1.2} />
            <text x={749} y={112} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
              VPS сервера приложения
            </text>
            <rect x={586} y={124} width={326} height={178} rx={2} fill="#FFFFFF" stroke={DIAGRAM_PALETTE.frameStroke} strokeWidth={0.9} />
            <rect x={596} y={134} width={306} height={158} rx={2} fill={DIAGRAM_PALETTE.moduleFill} stroke={DIAGRAM_PALETTE.moduleStroke} strokeWidth={1} />
            <text x={749} y={151} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
              Python / Django / Gunicorn — 6 модулей BBW
            </text>
            <rect x={604} y={158} width={290} height={20} rx={2} fill="#FFFFFF" stroke={DIAGRAM_PALETTE.frameStroke} strokeWidth={0.8} />
            <text x={749} y={171} textAnchor="middle" fontSize={8.8} fontWeight={600} fill={DIAGRAM_PALETTE.textDark}>
              Пользовательский веб-интерфейс (Django Auth)
            </text>
            {BBW_BLOCKS.map((blk, i) => {
              const col = i % 2;
              const row = Math.floor(i / 2);
              const bx = 604 + col * 148;
              const by = 185 + row * 32;
              return (
                <g key={blk.id}>
                  <rect x={bx} y={by} width={142} height={26} rx={2} fill="#FFFFFF" stroke={DIAGRAM_PALETTE.moduleStroke} strokeWidth={0.8} />
                  <text x={bx + 71} y={by + 16} textAnchor="middle" fontSize={8.2} fontWeight={600} fill={DIAGRAM_PALETTE.textDark}>
                    {blk.num}. {blk.name.length > 22 ? `${blk.name.slice(0, 20)}…` : blk.name}
                  </text>
                </g>
              );
            })}

            <rect x={570} y={336} width={358} height={144} rx={2} fill="#FFFFFF" stroke={DIAGRAM_PALETTE.cardStroke} strokeWidth={1.2} />
            <text x={749} y={356} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
              VPS сервера базы данных
            </text>
            <ArtifactDoc x={594} y={372} w={310} h={42} title="PostgreSQL 16" sub="Система управления базами данных" />
            <ArtifactDoc x={594} y={424} w={310} h={40} title="База данных автомойки" sub="оперативные документы и учётный журнал" />

            <line x1={184} y1={154} x2={284} y2={154} stroke="#334155" strokeWidth={1.1} strokeDasharray="4 3" markerEnd="url(#depA)" />
            <text x={232} y={147} textAnchor="middle" fontSize={9} fill="#1E293B">HTTPS</text>

            <line x1={284} y1={178} x2={184} y2={178} stroke="#334155" strokeWidth={1.1} strokeDasharray="4 3" markerEnd="url(#depA)" />
            <text x={232} y={191} textAnchor="middle" fontSize={9} fill="#1E293B">HTML/JSON</text>

            <line x1={496} y1={162} x2={596} y2={162} stroke="#334155" strokeWidth={1.1} strokeDasharray="4 3" markerEnd="url(#depA)" />
            <text x={546} y={155} textAnchor="middle" fontSize={9} fill="#1E293B">API HTTP</text>

            <line x1={749} y1={316} x2={749} y2={372} stroke="#334155" strokeWidth={1.1} strokeDasharray="4 3" markerEnd="url(#depA)" />
            <text x={800} y={331} textAnchor="middle" fontSize={9} fill="#1E293B">SQL Порт 5432</text>

            <path d="M 594 402 L 184 374" fill="none" stroke="#334155" strokeWidth={1.1} strokeDasharray="4 3" markerEnd="url(#depA)" />
            <rect x={318} y={376} width={150} height={18} rx={2} fill="#FFFFFF" fillOpacity={0.9} />
            <text x={393} y={388} textAnchor="middle" fontSize={9} fill="#1E293B">Резервные копии и WAL</text>
          </svg>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
        <div className="border-b border-[#E4E2DC] bg-[#FAF9F5] px-4 py-2.5 text-[13px] font-semibold text-[#1A1916]">
          Описание узлов
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[#E4E2DC] text-[11.5px] text-[#55534D]">
                <th className="px-4 py-2.5 font-semibold">Узел</th>
                <th className="px-4 py-2.5 font-semibold">Размещённые компоненты</th>
                <th className="px-4 py-2.5 font-semibold">Назначение</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EFEA]">
              {DEPLOYMENT_NODES.map((n) => (
                <tr key={n.id}>
                  <td className="px-4 py-2.5 font-semibold text-[#1A1916]">{n.name}</td>
                  <td className="px-4 py-2.5 text-[#3D3B36]">
                    {n.artifacts.join('; ')}
                    {n.bbwBlocks.length > 0 ? ` · все ${n.bbwBlocks.length} модулей BBW` : ''}
                  </td>
                  <td className="px-4 py-2.5 text-[#4C4A45]">{n.purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function TeamsDiagram() {
  return (
    <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-[15px] font-semibold text-[#1A1916]">
            Организация команд — 2 функциональные команды / 2 участника
          </h3>
          <p className="text-[12px] text-[#66645D]">
            Все 6 модулей BBW (и 15 блоков из С1–С6) распределены между командами 1 и 2 без пересечений.
          </p>
        </div>
        <DiagramToolbar diagramId="fig16_teams" fileBase="16_Organizatsia_komand" />
      </div>

      <div className="diagram-scroll overflow-x-auto">
        <svg
          data-diagram-id="fig16_teams"
          viewBox="0 0 920 420"
          className="min-w-[760px] w-full"
          role="img"
          aria-label="Схема организации команд"
        >
          <defs>
            <marker id="tmA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
            </marker>
          </defs>

          <rect x={300} y={14} width={320} height={60} rx={2} fill={DIAGRAM_PALETTE.frameInnerFill} stroke={DIAGRAM_PALETTE.frameStroke} strokeWidth={1.2} />
          <text x={460} y={36} textAnchor="middle" fontSize={12} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
            Руководитель проекта / системный аналитик
          </text>
          <text x={460} y={54} textAnchor="middle" fontSize={10} fill={DIAGRAM_PALETTE.textMuted}>
            Формирует требования, приоритеты и принимает результаты
          </text>

          <path d="M 380 74 L 380 96 L 232 96 L 232 114" fill="none" stroke={DIAGRAM_PALETTE.edge} strokeWidth={1.2} markerEnd="url(#tmA)" />
          <text x={312} y={92} textAnchor="middle" fontSize={9.5} fill={DIAGRAM_PALETTE.textMuted}>Требования и приоритеты</text>
          <path d="M 540 74 L 540 96 L 688 96 L 688 114" fill="none" stroke={DIAGRAM_PALETTE.edge} strokeWidth={1.2} markerEnd="url(#tmA)" />
          <text x={612} y={92} textAnchor="middle" fontSize={9.5} fill={DIAGRAM_PALETTE.textMuted}>Требования и приоритеты</text>

          {TEAM_UNITS.map((team, idx) => {
            const tx = idx === 0 ? 40 : 496;
            const tw = 384;
            const blocks = BBW_BLOCKS.filter((b) => team.ownedBlocks.includes(b.id));
            return (
              <g key={team.id}>
                <rect x={tx} y={114} width={tw} height={48} rx={2} fill={DIAGRAM_PALETTE.actorFill} stroke={DIAGRAM_PALETTE.actorStroke} strokeWidth={1.2} />
                <text x={tx + tw / 2} y={134} textAnchor="middle" fontSize={12} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
                  {team.name}
                </text>
                <text x={tx + tw / 2} y={150} textAnchor="middle" fontSize={10.5} fill={DIAGRAM_PALETTE.textMuted}>
                  {team.shortTitle}
                </text>

                {blocks.map((blk, bIdx) => {
                  const bx = tx + 12;
                  const by = 182 + bIdx * 48;
                  return (
                    <g key={blk.id}>
                      <line x1={tx + tw / 2} y1={162} x2={tx + tw / 2} y2={172} stroke={DIAGRAM_PALETTE.edge} strokeWidth={1} />
                      <rect x={bx} y={by} width={360} height={38} rx={2} fill={DIAGRAM_PALETTE.moduleFill} stroke={DIAGRAM_PALETTE.moduleStroke} strokeWidth={1} />
                      <text x={bx + 180} y={by + 23} textAnchor="middle" fontSize={11} fontWeight={600} fill={DIAGRAM_PALETTE.textDark}>
                        {blk.num}. {blk.name}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

          <rect x={28} y={170} width={864} height={162} rx={3} fill="none" stroke={DIAGRAM_PALETTE.extStroke} strokeDasharray="4 3" strokeWidth={1} />

          <text x={460} y={352} textAnchor="middle" fontSize={11} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
            Общие компетенции (совмещаются участниками команд)
          </text>
          {SHARED_SPECIALISTS.map((sp, i) => {
            const sx = 28 + i * 296;
            const summary = sp.desc.split(':')[0].trim();
            return (
              <g key={sp.role}>
                <rect x={sx} y={362} width={272} height={48} rx={2} fill={DIAGRAM_PALETTE.extFill} stroke={DIAGRAM_PALETTE.extStroke} strokeWidth={1} />
                <text x={sx + 136} y={381} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
                  {sp.role}
                </text>
                <text x={sx + 136} y={397} textAnchor="middle" fontSize={9.2} fill={DIAGRAM_PALETTE.textMuted}>
                  {summary}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export function RoadmapDiagram() {
  return (
    <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-[15px] font-semibold text-[#1A1916]">
            План внедрения и развития (ориентировочные сроки)
          </h3>
          <span className="text-[12px] text-[#15803D]">От запуска до опытной эксплуатации — 4 месяца</span>
        </div>
        <DiagramToolbar diagramId="fig17_roadmap" fileBase="17_Plan_vnedrenia" />
      </div>

      <div className="diagram-scroll overflow-x-auto">
        <svg
          data-diagram-id="fig17_roadmap"
          viewBox="0 0 980 410"
          className="min-w-[840px] w-full"
          role="img"
          aria-label="План внедрения автомойки"
        >
          <defs>
            <marker id="rmP" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={DIAGRAM_PALETTE.edge} />
            </marker>
          </defs>

          {[
            { x: 105, text: 'Нужны каталог версий, 4 поста и защита от накладок' },
            { x: 345, text: 'Клиентам — онлайн-запись; админу — смены и склад' },
            { x: 585, text: 'Нужна проверка ролей, скорости и бэкапов' },
            { x: 805, text: 'Обучение персонала до старта реального потока' },
          ].map((g) => (
            <g key={g.text}>
              <rect x={g.x} y={14} width={178} height={46} rx={2} fill={DIAGRAM_PALETTE.extFill} stroke={DIAGRAM_PALETTE.extStroke} strokeWidth={1} />
              <text x={g.x + 89} y={32} textAnchor="middle" fontSize={9.2} fill={DIAGRAM_PALETTE.textMuted}>
                {g.text.slice(0, 30)}
              </text>
              <text x={g.x + 89} y={46} textAnchor="middle" fontSize={9.2} fill={DIAGRAM_PALETTE.textMuted}>
                {g.text.slice(30)}
              </text>
            </g>
          ))}

          {MILESTONES.map((ms, i) => {
            const x = 14 + i * 160;
            return (
              <g key={ms.id}>
                <rect
                  x={x}
                  y={80}
                  width={136}
                  height={62}
                  rx={2}
                  fill={ms.isMvp ? DIAGRAM_PALETTE.moduleFill : DIAGRAM_PALETTE.frameFill}
                  stroke={ms.isMvp ? DIAGRAM_PALETTE.moduleStroke : DIAGRAM_PALETTE.frameStroke}
                  strokeWidth={ms.isMvp ? 1.8 : 1.1}
                />
                <text x={x + 68} y={103} textAnchor="middle" fontSize={10.2} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
                  {ms.plateau.slice(0, 18)}
                </text>
                {ms.plateau.length > 18 && (
                  <text x={x + 68} y={117} textAnchor="middle" fontSize={10} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>
                    {ms.plateau.slice(18)}
                  </text>
                )}
                <text x={x + 68} y={133} textAnchor="middle" fontSize={9.2} fill={DIAGRAM_PALETTE.textMuted}>
                  {ms.timeframe}
                </text>
                {i < MILESTONES.length - 1 && (
                  <line x1={x + 136} y1={111} x2={x + 160} y2={111} stroke={DIAGRAM_PALETTE.edge} strokeWidth={1.3} markerEnd="url(#rmP)" />
                )}
              </g>
            );
          })}

          <text x={14} y={182} fontSize={11} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>Версии и сроки</text>
          <text x={14} y={248} fontSize={11} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>Что реализуем</text>

          {[
            { x: 162, ver: 'Версия 1.0 · MVP', time: '1–2-й мес.', lines: ['Каталог и версии услуг', 'Онлайн-запись и 4 поста', 'Заказ-наряды и перемойки', 'Смены, склад и отчёты'] },
            { x: 432, ver: 'Версия 1.1 · Подготовка', time: '3-й мес.', lines: ['Проверка 6 сценариев', '10 параллельных сессий', 'Проверка 4 ролей', 'Настройка Nginx и WAL'] },
            { x: 702, ver: 'Версия 1.2 · Пилот', time: '4-й мес.', lines: ['Запуск на 1 автомойке', 'Работа на реальном потоке', 'Обучение и сбор правок', 'Подготовка плана 2.0'] },
          ].map((col) => (
            <g key={col.ver}>
              <rect x={col.x} y={162} width={220} height={42} rx={2} fill={DIAGRAM_PALETTE.moduleFill} stroke={DIAGRAM_PALETTE.moduleStroke} strokeWidth={1} />
              <text x={col.x + 110} y={180} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>{col.ver}</text>
              <text x={col.x + 110} y={195} textAnchor="middle" fontSize={9.5} fill={DIAGRAM_PALETTE.textMuted}>{col.time}</text>
              <line x1={col.x + 110} y1={204} x2={col.x + 110} y2={220} stroke={DIAGRAM_PALETTE.edge} strokeDasharray="3 2" />
              <rect x={col.x} y={220} width={220} height={74} rx={4} fill="#FFFFFF" stroke={DIAGRAM_PALETTE.cardStroke} strokeWidth={1} />
              {col.lines.map((ln, idx) => (
                <text key={ln} x={col.x + 14} y={239 + idx * 15} fontSize={9.8} fill={DIAGRAM_PALETTE.textDark}>
                  • {ln}
                </text>
              ))}
            </g>
          ))}

          <text x={14} y={328} fontSize={11} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>Дальнейшее развитие</text>
          <rect x={162} y={310} width={220} height={82} rx={2} fill={DIAGRAM_PALETTE.extFill} stroke={DIAGRAM_PALETTE.extStroke} strokeDasharray="4 3" strokeWidth={1} />
          <text x={272} y={329} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DIAGRAM_PALETTE.textDark}>Версия 2.0 · После MVP</text>
          <text x={272} y={346} textAnchor="middle" fontSize={9.5} fill={DIAGRAM_PALETTE.textMuted}>Сеть автомоек (Точка)</text>
          <text x={272} y={360} textAnchor="middle" fontSize={9.5} fill={DIAGRAM_PALETTE.textMuted}>Лояльность и абонементы</text>
          <text x={272} y={374} textAnchor="middle" fontSize={9.5} fill={DIAGRAM_PALETTE.textMuted}>Дозаторы химии и мобильное app</text>
          <text x={410} y={356} fontSize={10.5} fill={DIAGRAM_PALETTE.textMuted}>
            Дополнительные возможности реализуются после оценки результатов пилота и не входят в первоначальный MVP.
          </text>
        </svg>
      </div>

      <div className="mt-4 border-t border-[#E4E2DC] pt-4">
        <div className="mb-2.5 font-display text-[13.5px] font-bold text-[#1A1916]">
          Запуск и приёмка MVP
        </div>
        <div className="grid gap-3 text-[12px] sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: 'Развёртывание', d: 'Подготовить VPS приложения и БД, настроить Nginx, PostgreSQL, HTTPS и суточное копирование WAL.' },
            { t: 'Пилотная эксплуатация', d: 'Начать работу на 1 автомойке (4 поста), проверить запись, перемойки, кассу и инвентаризацию.' },
            { t: 'Приёмка владельцем', d: 'Пройти сценарии C1–C6 и критерии дерева качества (скорость ≤ 2 с, 4 роли, 0 пересечений слотов).' },
            { t: 'Действия при сбое', d: 'Внешняя касса продолжает работать автономно; при критической ошибке — восстановление БД из копии WAL.' },
          ].map((col) => (
            <div key={col.t}>
              <div className="font-semibold text-[#1A1916]">{col.t}</div>
              <p className="mt-1 leading-relaxed text-[#4C4A45]">{col.d}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
