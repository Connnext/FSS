import type { ScenarioItem } from '../../types/fss';
import { DiagramToolbar } from '../DiagramToolbar';
import type { DrawioDiagramId } from '../../utils/drawioExport';

interface SequenceDiagramProps {
  scenario: ScenarioItem;
}

export function SequenceDiagram({ scenario }: SequenceDiagramProps) {
  const { participants, sequence } = scenario;
  const diagramId = `fig06_seq_${scenario.id}` as DrawioDiagramId;
  const colWidth = 152;
  const leftPad = 36;
  const width = Math.max(760, leftPad * 2 + participants.length * colWidth);
  const topY = 58;
  const rowH = 44;
  const height = topY + 26 + sequence.length * rowH + 44;

  const getX = (name: string) => {
    const idx = participants.indexOf(name);
    const safeIdx = idx === -1 ? 0 : idx;
    return leftPad + safeIdx * colWidth + colWidth / 2;
  };

  // Compute alt/loop frame rectangles
  const frames: { startRow: number; endRow: number; label: string; isAlt: boolean }[] = [];
  let openFrame: { startRow: number; label: string; isAlt: boolean } | null = null;
  sequence.forEach((msg, i) => {
    if (msg.frame === 'alt_start' || msg.frame === 'loop_start') {
      openFrame = {
        startRow: i,
        label: msg.frameLabel ?? (msg.frame === 'loop_start' ? 'loop' : 'alt'),
        isAlt: msg.frame === 'alt_start',
      };
    } else if (msg.frame === 'alt_end' || msg.frame === 'loop_end') {
      if (openFrame) {
        frames.push({ ...openFrame, endRow: i });
        openFrame = null;
      }
    }
  });

  return (
    <div className="rounded-lg border border-[#E4E2DC] bg-white p-3 sm:p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[12px] text-[#66645D]">
          Участники и альтернативные ветки сценария {scenario.code}
        </span>
        <DiagramToolbar diagramId={diagramId} fileBase={`06_Sequence_${scenario.code}`} />
      </div>
      <div className="diagram-scroll overflow-x-auto">
      <svg
        data-diagram-id={diagramId}
        viewBox={`0 0 ${width} ${height}`}
        className="min-w-[680px] w-full"
        role="img"
        aria-label={`Sequence-диаграмма ${scenario.code}`}
      >
        <defs>
          <marker id="seqSolid" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1A1916" />
          </marker>
          <marker id="seqOpen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="#475569" strokeWidth="1.5" />
          </marker>
        </defs>

        {/* Frames */}
        {frames.map((fr, idx) => {
          const y1 = topY + 12 + fr.startRow * rowH;
          const y2 = topY + 34 + fr.endRow * rowH;
          return (
            <g key={idx}>
              <rect
                x={18}
                y={y1}
                width={width - 36}
                height={y2 - y1 + 12}
                rx={4}
                fill={fr.isAlt ? '#FEFCE8' : '#F0F9FF'}
                fillOpacity={0.55}
                stroke={fr.isAlt ? '#CA8A04' : '#0284C7'}
                strokeWidth={1.1}
                strokeDasharray="5 3"
              />
              <rect
                x={18}
                y={y1}
                width={Math.min(200, fr.label.length * 6.8 + 18)}
                height={18}
                fill={fr.isAlt ? '#FEF08A' : '#E0F2FE'}
                stroke={fr.isAlt ? '#CA8A04' : '#0284C7'}
                strokeWidth={1}
              />
              <text x={25} y={y1 + 13} fontSize={10} fontWeight={600} fill="#1A1916">
                {fr.label}
              </text>
            </g>
          );
        })}

        {/* Lifelines */}
        {participants.map((p) => {
          const x = getX(p);
          return (
            <g key={p}>
              <line x1={x} y1={topY} x2={x} y2={height - 28} stroke="#CBD5E1" strokeWidth={1.2} strokeDasharray="4 4" />
              <rect x={x - 62} y={14} width={124} height={36} rx={4} fill="#F7F6F2" stroke="#1A1916" strokeWidth={1.2} />
              <text x={x} y={36} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#1A1916">
                {p}
              </text>
            </g>
          );
        })}

        {/* Messages */}
        {sequence.map((msg, i) => {
          const y = topY + 34 + i * rowH;
          const x1 = getX(msg.from);
          const x2 = getX(msg.to);
          const isReply = msg.kind === 'reply';
          const isElse = msg.frame === 'alt_else';

          return (
            <g key={i}>
              {isElse && (
                <>
                  <line x1={18} y1={y - 22} x2={width - 18} y2={y - 22} stroke="#CA8A04" strokeDasharray="4 3" strokeWidth={1} />
                  <text x={26} y={y - 9} fontSize={10} fontWeight={600} fill="#854D0E">
                    {msg.frameLabel}
                  </text>
                </>
              )}
              {msg.kind === 'self' ? (
                <>
                  <path
                    d={`M ${x1} ${y - 6} L ${x1 + 36} ${y - 6} L ${x1 + 36} ${y + 12} L ${x1 + 2} ${y + 12}`}
                    fill="none"
                    stroke="#1A1916"
                    strokeWidth={1.3}
                    markerEnd="url(#seqSolid)"
                  />
                  <text x={x1 + 44} y={y + 6} fontSize={10.5} fill="#1A1916">
                    {msg.label}
                  </text>
                </>
              ) : (
                <>
                  <line
                    x1={x1}
                    y1={y}
                    x2={x2}
                    y2={y}
                    stroke={isReply ? '#475569' : '#1A1916'}
                    strokeWidth={1.3}
                    strokeDasharray={isReply ? '5 3' : undefined}
                    markerEnd={isReply ? 'url(#seqOpen)' : 'url(#seqSolid)'}
                  />
                  <text
                    x={(x1 + x2) / 2}
                    y={y - 6}
                    textAnchor="middle"
                    fontSize={10.5}
                    fill={isReply ? '#475569' : '#1A1916'}
                  >
                    {msg.label}
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
      </div>
    </div>
  );
}
