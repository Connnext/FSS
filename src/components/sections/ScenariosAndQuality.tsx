import { useState } from 'react';
import {
  FUNCTIONAL_ITEMS,
  QUALITY_BRANCHES,
  QUALITY_CONFLICTS,
  SCENARIOS,
  SECTIONS,
} from '../../data/fssData';
import { SectionHeader } from '../SectionHeader';
import { SequenceDiagram } from '../diagrams/SequenceDiagram';
import { DiagramToolbar } from '../DiagramToolbar';

export function ScenariosSection() {
  const meta = SECTIONS.find((s) => s.id === 's6')!;
  const [selectedId, setSelectedId] = useState<string>(SCENARIOS[0].id);
  const scenario = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  return (
    <div>
      <SectionHeader
        section={meta}
        subtitle="Все 6 сценариев из вашего файла 06.pdf с добавленными Sequence-диаграммами (alt / loop) и вашей Таблицей 2 покрытия функций."
      />

      <div className="mb-4 flex flex-wrap gap-1.5">
        {SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            onClick={() => setSelectedId(sc.id)}
            className={`rounded-md border px-3 py-1.5 text-[12.5px] font-medium ${
              sc.id === scenario.id
                ? 'border-[#1A1916] bg-[#1A1916] text-white'
                : 'border-[#E4E2DC] bg-white text-[#4C4A45] hover:bg-[#EEEDE7]'
            }`}
          >
            <span className="font-mono mr-1">{sc.code}</span>
            <span className="opacity-80">{sc.kind === 'alt' ? 'перемойка' : 'осн.'}</span>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <div className="rounded-lg border border-[#E4E2DC] bg-white p-5">
          <div className="flex flex-wrap items-center gap-x-2 text-[11.5px] font-medium uppercase tracking-wide text-[#66645D]">
            <span className="font-mono text-[#0369A1]">{scenario.code}</span>
            <span aria-hidden="true">·</span>
            <span>Участники: {scenario.actors.join(', ')}</span>
          </div>
          <h2 className="mt-1 font-display text-xl font-bold text-[#1A1916]">{scenario.title}</h2>
          {scenario.altNote && (
            <p className="mt-2 rounded-md border border-[#E4E2DC] bg-[#FAF9F5] px-3 py-2 text-[12.5px] text-[#3D3B36]">
              {scenario.altNote}
            </p>
          )}

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#E4E2DC] text-[11.5px] text-[#66645D]">
                  <th className="py-2 pr-3 font-semibold">Шаг</th>
                  <th className="py-2 pr-3 font-semibold">Кто</th>
                  <th className="py-2 pr-3 font-semibold">Действие</th>
                  <th className="py-2 pr-3 font-semibold">Реакция системы</th>
                  <th className="py-2 font-semibold">Функц. блоки (из вашего PDF)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EFEA]">
                {scenario.steps.map((st) => (
                  <tr key={st.num} className={st.isAlt ? 'bg-[#FEFCE8]/55' : undefined}>
                    <td className="py-2 pr-3 font-mono tabular-nums text-[#0369A1]">{st.num}</td>
                    <td className="whitespace-nowrap py-2 pr-3 font-medium text-[#1A1916]">{st.actor}</td>
                    <td className="py-2 pr-3 text-[#2F2E2A]">{st.action}</td>
                    <td className="py-2 pr-3 text-[#4C4A45]">{st.systemResponse}</td>
                    <td className="py-2 text-[12px] text-[#55534D]">
                      {(st.bbwTags ?? []).join('; ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="mb-2 font-display text-[15px] font-semibold text-[#1A1916]">
            Sequence-диаграмма ({scenario.code})
          </h3>
          <SequenceDiagram scenario={scenario} />
        </div>

        {/* Table 2 from GorevMA */}
        <div className="overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
          <div className="border-b border-[#E4E2DC] bg-[#FAF9F5] px-4 py-2.5 text-[13px] font-semibold text-[#1A1916]">
            Таблица 2 — Покрытие ключевой функциональности основными сценариями
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#E4E2DC] text-[11.5px] text-[#55534D]">
                  <th className="px-4 py-2 font-semibold">№</th>
                  <th className="px-4 py-2 font-semibold">Функция из раздела 2</th>
                  <th className="px-4 py-2 font-semibold">Сценарии</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EFEA]">
                {FUNCTIONAL_ITEMS.map((fn) => (
                  <tr key={fn.id}>
                    <td className="px-4 py-2 font-mono text-[#0369A1]">{fn.id}</td>
                    <td className="px-4 py-2 text-[#2F2E2A]">{fn.text}</td>
                    <td className="whitespace-nowrap px-4 py-2 font-mono text-[#1A1916]">
                      {fn.scenarios.map((sid) => SCENARIOS.find((s) => s.id === sid)?.code ?? sid).join(', ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-[#F0EFEA] bg-[#FAF9F5] px-4 py-2 text-[11.5px] text-[#55534D]">
            Указаны сценарии непосредственного выполнения функции пользователем (например, просмотр отчётов F8 и фиксация выплат F9 в С6); сценарии формирования исходных данных (С1–С5) показаны в таблице соответствия BBW (раздел 8.5).
          </div>
        </div>
      </div>
    </div>
  );
}

export function QualitySection() {
  const meta = SECTIONS.find((s) => s.id === 's7')!;

  return (
    <div>
      <SectionHeader
        section={meta}
        subtitle="Ваши 6 атрибутов качества из 07.pdf, дополненные приоритетами, владельцами норм и разрешением конфликтов (Л3)."
      />

      {/* Visual Tree (Polukhina/GorevMA clean style) */}
      <div className="mb-5 rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[13px] font-semibold text-[#1A1916]">
            Рисунок 7.1 — Дерево атрибутов качества
          </span>
          <DiagramToolbar diagramId="fig07_quality_tree" fileBase="07_Derevo_kachestva" />
        </div>
        <div className="diagram-scroll overflow-x-auto">
          <svg data-diagram-id="fig07_quality_tree" viewBox="0 0 900 292" className="min-w-[740px] w-full" role="img" aria-label="Дерево атрибутов качества">
            <rect x={225} y={14} width={450} height={54} rx={4} fill="#FFFFFF" stroke="#475569" strokeWidth={1.3} />
            <text x={450} y={36} textAnchor="middle" fontSize={12} fontWeight={700} fill="#1A1916">
              Система автомойки хороша, если обеспечивает быстрое и удобное
            </text>
            <text x={450} y={53} textAnchor="middle" fontSize={11.5} fontWeight={600} fill="#334155">
              обслуживание, целостный учёт заказов/материалов, надёжность и роли
            </text>

            <line x1={450} y1={68} x2={450} y2={88} stroke="#64748B" strokeWidth={1.2} />
            <line x1={230} y1={88} x2={670} y2={88} stroke="#64748B" strokeWidth={1.2} />

            {QUALITY_BRANCHES.map((qb, idx) => {
              const col = idx % 2;
              const row = Math.floor(idx / 2);
              const x = col === 0 ? 30 : 470;
              const y = 102 + row * 62;
              return (
                <g key={qb.priority}>
                  <rect x={x} y={y} width={400} height={52} rx={4} fill="#FAF9F5" stroke="#64748B" strokeWidth={1.1} />
                  <text x={x + 12} y={y + 20} fontSize={11.5} fontWeight={700} fill="#1A1916">
                    Пр. {qb.priority}. {qb.name}
                  </text>
                  <text x={x + 12} y={y + 38} fontSize={10} fill="#4C4A45">
                    Владелец: {qb.normOwner} · {qb.metric.slice(0, 44)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="mb-5 overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[#E4E2DC] bg-[#FAF9F5] text-[11.5px] text-[#55534D]">
                <th className="px-4 py-2.5 font-semibold">Пр.</th>
                <th className="px-4 py-2.5 font-semibold">Атрибут и владелец нормы</th>
                <th className="px-4 py-2.5 font-semibold">Критерий приёмки</th>
                <th className="px-4 py-2.5 font-semibold">Как проверить</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EFEA]">
              {QUALITY_BRANCHES.map((qb) => (
                <tr key={qb.priority}>
                  <td className="px-4 py-2.5 font-mono font-bold tabular-nums text-[#0369A1]">
                    {qb.priority}
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="font-semibold text-[#1A1916]">{qb.name}</div>
                    <div className="text-[11px] text-[#66645D]">
                      {qb.isoCategory} · {qb.normOwner}
                    </div>
                  </td>
                  <td className="px-4 py-2.5 text-[#2F2E2A]">{qb.metric}</td>
                  <td className="px-4 py-2.5 text-[#4C4A45]">{qb.verification}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-lg border border-[#E4E2DC] bg-white p-5">
        <h2 className="font-display text-[15.5px] font-bold text-[#1A1916]">
          Разрешение конфликтов целей (дополнено по Л3, слайд 44)
        </h2>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {QUALITY_CONFLICTS.map((cf) => (
            <div key={cf.pair} className="rounded-md border border-[#E4E2DC] bg-[#FAF9F5] p-3.5">
              <div className="font-mono text-[11px] font-semibold text-[#BE123C]">{cf.pair}</div>
              <div className="mt-1 text-[13px] font-semibold text-[#1A1916]">{cf.decision}</div>
              <p className="mt-1 text-[12px] leading-relaxed text-[#4C4A45]">{cf.mechanism}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
