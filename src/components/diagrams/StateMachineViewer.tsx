import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { SCENARIOS, STATE_MACHINES } from '../../data/fssData';
import type { StateMachineDef, StateTransition } from '../../types/fss';
import { DiagramToolbar } from '../DiagramToolbar';
import type { DrawioDiagramId } from '../../utils/drawioExport';

function getSmBoxSize(st: { kind: string; label: string }) {
  if (st.kind === 'start') return { w: 84, h: 42 };
  if (st.label.includes('\n')) return { w: 168, h: 64 };
  if (st.label.length >= 10) return { w: 146, h: 60 };
  return { w: 124, h: 58 };
}

function StateDiagramCard({
  sm,
  highlightState,
}: {
  sm: StateMachineDef;
  highlightState?: string;
}) {
  const sizeById = new Map(sm.states.map((st) => [st.id, getSmBoxSize(st)]));
  const maxX = Math.max(880, Math.max(...sm.states.map((s) => s.x + (sizeById.get(s.id)?.w ?? 132) / 2)) + 34);
  const maxY = Math.max(240, Math.max(...sm.states.map((s) => s.y + (sizeById.get(s.id)?.h ?? 60) / 2)) + 48);
  const diagramId = `fig11_${sm.id}` as DrawioDiagramId;

  return (
    <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
        <div>
          <h3 className="font-display text-[15px] font-bold text-[#1A1916]">
            Состояния объекта «{sm.objectName}»
          </h3>
          <p className="mt-1 text-[12.5px] text-[#4C4A45]">{sm.description}</p>
        </div>
        <DiagramToolbar diagramId={diagramId} fileBase={`11_Statusy_${sm.id.replace('sm_', '')}`} />
      </div>

      <div className="diagram-scroll overflow-x-auto">
        <svg
          data-diagram-id={diagramId}
          viewBox={`0 0 ${maxX} ${maxY}`}
          className="min-w-[740px] w-full"
          role="img"
          aria-label={`Диаграмма состояний ${sm.objectName}`}
        >
          <defs>
            <marker id={`stA-${sm.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
            </marker>
          </defs>

          {/* Transitions with offset 2-line captions cleanly above or below arrows */}
          {sm.transitions.map((tr) => {
            const a = sm.states.find((s) => s.id === tr.from);
            const b = sm.states.find((s) => s.id === tr.to);
            if (!a || !b) return null;
            const aw = sizeById.get(a.id)?.w ?? 124;
            const bw = sizeById.get(b.id)?.w ?? 124;
            const isActive = highlightState === tr.from;
            const x1 = a.x + aw / 2;
            const x2 = b.x - bw / 2;
            const y1 = a.y;
            const y2 = b.y;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2 + (tr.labelDy ?? -26);
            const lines = (tr.diagramLabel ?? tr.caption).split('\n');
            const maxChars = lines.reduce((m, ln) => Math.max(m, ln.length), 0);
            const labelW = Math.min(200, Math.max(92, maxChars * 5.6 + 14));
            const labelLh = 12;
            const labelH = lines.length * labelLh + 8;

            return (
              <g key={tr.id}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isActive ? '#0369A1' : '#334155'}
                  strokeWidth={isActive ? 2 : 1.25}
                  markerEnd={`url(#stA-${sm.id})`}
                />
                <rect
                  x={mx - labelW / 2}
                  y={my - labelH / 2}
                  width={labelW}
                  height={labelH}
                  rx={4}
                  fill="#FFFFFF"
                  fillOpacity={0.96}
                />
                {lines.map((ln, li) => (
                  <text
                    key={li}
                    x={mx}
                    y={my - ((lines.length - 1) * labelLh) / 2 + li * labelLh + 3}
                    textAnchor="middle"
                    fontSize={9.2}
                    fill="#1E293B"
                  >
                    {ln}
                  </text>
                ))}
              </g>
            );
          })}

          {/* State boxes */}
          {sm.states.map((st) => {
            const isCurrent = highlightState === st.id;
            const { w, h } = sizeById.get(st.id) ?? { w: 132, h: 60 };
            const fill = isCurrent
              ? '#C6EAF1'
              : st.kind === 'start'
                ? '#F1F5F9'
                : st.kind === 'final'
                  ? '#DDF3F7'
                  : st.kind === 'warn'
                    ? '#FEF3C7'
                    : '#FFFFFF';
            const stroke = isCurrent ? '#2F7D8F' : '#4BA3B5';
            const lines = st.label.split('\n');
            const lh = 14;

            return (
              <g key={st.id}>
                <rect
                  x={st.x - w / 2}
                  y={st.y - h / 2}
                  width={w}
                  height={h}
                  rx={10}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isCurrent ? 2.4 : 1.4}
                />
                {lines.map((ln, li) => (
                  <text
                    key={li}
                    x={st.x}
                    y={st.y - ((lines.length - 1) * lh) / 2 + li * lh + 4}
                    textAnchor="middle"
                    fontSize={11}
                    fontWeight={700}
                    fill="#0F172A"
                  >
                    {ln}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export function StateMachineViewer() {
  const [mode, setMode] = useState<'all' | 'sim'>('all');
  const [simSmId, setSimSmId] = useState<string>('sm_order');
  const activeSm = STATE_MACHINES.find((m) => m.id === simSmId) ?? STATE_MACHINES[0];
  const [current, setCurrent] = useState<string>(activeSm.initialState);
  const [log, setLog] = useState<StateTransition[]>([]);

  const handleSelectSm = (id: string) => {
    const next = STATE_MACHINES.find((m) => m.id === id) ?? STATE_MACHINES[0];
    setSimSmId(next.id);
    setCurrent(next.initialState);
    setLog([]);
  };

  const allTransitions = STATE_MACHINES.flatMap((sm) =>
    sm.transitions.map((t) => ({ sm, t }))
  );

  const avail = activeSm.transitions.filter((t) => t.from === current);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-md border border-[#E4E2DC] bg-white p-0.5 text-[12.5px]">
          <button
            type="button"
            onClick={() => setMode('all')}
            className={`rounded-[4px] px-3 py-1.5 font-medium ${
              mode === 'all' ? 'bg-[#1A1916] text-white' : 'text-[#55534D]'
            }`}
          >
            Все 3 диаграммы (как в отчёте)
          </button>
          <button
            type="button"
            onClick={() => setMode('sim')}
            className={`rounded-[4px] px-3 py-1.5 font-medium ${
              mode === 'sim' ? 'bg-[#1A1916] text-white' : 'text-[#55534D]'
            }`}
          >
            Интерактивный симулятор
          </button>
        </div>
      </div>

      {mode === 'all' ? (
        <div className="space-y-4">
          {STATE_MACHINES.map((sm) => (
            <StateDiagramCard key={sm.id} sm={sm} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {STATE_MACHINES.map((sm) => (
                <button
                  key={sm.id}
                  type="button"
                  onClick={() => handleSelectSm(sm.id)}
                  className={`rounded-md border px-3 py-1 text-[12px] font-medium ${
                    sm.id === activeSm.id
                      ? 'border-[#0369A1] bg-[#E0F2FE] text-[#0C4A6E]'
                      : 'border-[#E4E2DC] bg-white text-[#4C4A45]'
                  }`}
                >
                  {sm.objectName}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setCurrent(activeSm.initialState);
                setLog([]);
              }}
              className="inline-flex items-center gap-1 rounded-md border border-[#E4E2DC] bg-white px-2.5 py-1 text-[12px] text-[#4C4A45]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Сброс
            </button>
          </div>

          <StateDiagramCard sm={activeSm} highlightState={current} />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-[#E4E2DC] bg-white p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#66645D]">
                Текущее состояние: {activeSm.states.find((s) => s.id === current)?.label}
              </div>
              <div className="mt-2.5 flex flex-col gap-2">
                {avail.length > 0 ? (
                  avail.map((tr) => (
                    <button
                      key={tr.id}
                      type="button"
                      onClick={() => {
                        setCurrent(tr.to);
                        setLog((p) => [tr, ...p]);
                      }}
                      className="rounded-md border border-[#CBD5E1] bg-[#FAF9F5] px-3 py-2 text-left text-[12.5px] hover:border-[#0369A1] hover:bg-[#F0F9FF]"
                    >
                      <div className="font-semibold text-[#0369A1]">{tr.caption}</div>
                      <div className="text-[11px] text-[#55534D]">
                        → {activeSm.states.find((s) => s.id === tr.to)?.label} ·{' '}
                        {SCENARIOS.find((s) => s.id === tr.scenario)?.code}
                      </div>
                    </button>
                  ))
                ) : (
                  <p className="text-[12.5px] text-[#66645D]">Конечное состояние — нажмите «Сброс».</p>
                )}
              </div>
            </div>

            <div className="rounded-lg border border-[#E4E2DC] bg-white p-4">
              <div className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[#66645D]">
                Журнал переходов
              </div>
              {log.length === 0 ? (
                <p className="text-[12.5px] text-[#66645D]">Выполните переход слева.</p>
              ) : (
                <ul className="divide-y divide-[#F0EFEA] text-[12px]">
                  {log.map((item, i) => (
                    <li key={`${item.id}-${i}`} className="py-1.5">
                      <strong className="text-[#1A1916]">
                        {activeSm.states.find((s) => s.id === item.from)?.label} →{' '}
                        {activeSm.states.find((s) => s.id === item.to)?.label}
                      </strong>
                      <div className="text-[#55534D]">{item.eventText}</div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Polukhina-style Correspondence Table */}
      <div className="overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
        <div className="border-b border-[#E4E2DC] bg-[#FAF9F5] px-4 py-2.5 text-[13px] font-semibold text-[#1A1916]">
          Проверка соответствия переходов сценариям С1–С6
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[#E4E2DC] text-[11.5px] text-[#55534D]">
                <th className="px-4 py-2 font-semibold">Сценарий</th>
                <th className="px-4 py-2 font-semibold">Объект и переход</th>
                <th className="px-4 py-2 font-semibold">Событие</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EFEA]">
              {allTransitions.map(({ sm, t }) => (
                <tr key={t.id}>
                  <td className="whitespace-nowrap px-4 py-2 font-mono text-[#0369A1]">
                    {SCENARIOS.find((s) => s.id === t.scenario)?.code ?? t.scenario}
                  </td>
                  <td className="whitespace-nowrap px-4 py-2 font-medium text-[#1A1916]">
                    {sm.objectName}: {sm.states.find((s) => s.id === t.from)?.label} →{' '}
                    {sm.states.find((s) => s.id === t.to)?.label}
                  </td>
                  <td className="px-4 py-2 text-[#4C4A45]">{t.eventText}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
