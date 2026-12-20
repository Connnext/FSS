import { useState } from 'react';
import { SCENARIOS, UML_ENTITIES, UML_RELATIONS } from '../../data/fssData';
import type { UmlEntity } from '../../types/fss';
import { DiagramToolbar } from '../DiagramToolbar';

const PKG_BOXES = [
  { name: 'Клиенты и ТС', x: 12, y: 12, w: 218, h: 386 },
  { name: 'Запись и заказы', x: 244, y: 12, w: 480, h: 386 },
  { name: 'Каталог и посты', x: 730, y: 12, w: 238, h: 386 },
  { name: 'Касса, склад и расчёты', x: 12, y: 408, w: 956, h: 256 },
];

export function UmlClassDiagram() {
  const [selectedId, setSelectedId] = useState<string>('ent_service_ver');
  const selected: UmlEntity =
    UML_ENTITIES.find((e) => e.id === selectedId) ?? UML_ENTITIES[0];

  const getHeight = (e: UmlEntity) => 34 + e.attributes.length * 13.5 + (e.stereotype ? 12 : 0);

  const getCenter = (id: string) => {
    const e = UML_ENTITIES.find((item) => item.id === id);
    if (!e) return { x: 0, y: 0 };
    return { x: e.x + e.w / 2, y: e.y + getHeight(e) / 2 };
  };

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-col justify-between gap-2 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-display text-[15px] font-semibold text-[#1A1916]">
              UML-диаграмма классов системы автоматизации автомойки
            </h3>
            <p className="text-[12px] text-[#66645D]">
              Стиль PlantUML / SM Lab · кликните по любому классу для просмотра роли и сценариев
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-3 text-[11px] text-[#55534D]">
              <span>+ обязательный</span>
              <span>− необязательный</span>
              <span>♦ композиция</span>
              <span>◇ агрегация</span>
            </div>
            <DiagramToolbar diagramId="fig10_uml_classes" fileBase="10_UML_klassy" />
          </div>
        </div>

        <div className="diagram-scroll overflow-x-auto">
          <svg data-diagram-id="fig10_uml_classes" viewBox="0 0 980 676" className="min-w-[820px] w-full" role="img" aria-label="UML-диаграмма классов автомойки">
            <defs>
              <marker id="plComp" viewBox="0 0 12 8" refX="1" refY="4" markerWidth="10" markerHeight="7" orient="auto">
                <path d="M 1 4 L 6 1 L 11 4 L 6 7 z" fill="#1E293B" />
              </marker>
              <marker id="plAggr" viewBox="0 0 12 8" refX="1" refY="4" markerWidth="10" markerHeight="7" orient="auto">
                <path d="M 1 4 L 6 1 L 11 4 L 6 7 z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.2" />
              </marker>
            </defs>

            {/* Package frames */}
            {PKG_BOXES.map((pkg) => (
              <g key={pkg.name}>
                <rect x={pkg.x} y={pkg.y} width={Math.max(120, pkg.name.length * 7.2 + 22)} height={20} fill="#E9F4F7" stroke="#4BA3B5" strokeWidth={1} />
                <text x={pkg.x + 8} y={pkg.y + 14} fontSize={10.5} fontWeight={700} fill="#1A1916">
                  {pkg.name}
                </text>
                <rect x={pkg.x} y={pkg.y + 20} width={pkg.w} height={pkg.h - 20} fill="#F3F9FB" fillOpacity={0.75} stroke="#4BA3B5" strokeWidth={1} />
              </g>
            ))}

            {/* Relations */}
            {UML_RELATIONS.map((rel, idx) => {
              const p1 = getCenter(rel.from);
              const p2 = getCenter(rel.to);
              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2;
              const markerStart =
                rel.kind === 'comp' ? 'url(#plComp)' : rel.kind === 'aggr' ? 'url(#plAggr)' : undefined;
              return (
                <g key={idx}>
                  <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#334155" strokeWidth={1.1} markerStart={markerStart} />
                  <rect x={mx - 22} y={my - 7} width={44} height={13} rx={2} fill="#FFFFFF" fillOpacity={0.92} />
                  <text x={mx} y={my + 2.5} textAnchor="middle" fontSize={8.5} fill="#334155" fontFamily="IBM Plex Mono, monospace">
                    {rel.fromCard}:{rel.toCard}
                  </text>
                </g>
              );
            })}

            {/* Classes */}
            {UML_ENTITIES.map((ent) => {
              const h = getHeight(ent);
              const headerH = ent.stereotype ? 34 : 24;
              const isSelected = ent.id === selected.id;
              return (
                <g key={ent.id} onClick={() => setSelectedId(ent.id)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={ent.x}
                    y={ent.y}
                    width={ent.w}
                    height={h}
                    rx={2}
                    fill="#FFFFFF"
                    stroke={isSelected ? '#2F7D8F' : '#4BA3B5'}
                    strokeWidth={isSelected ? 2.2 : 1}
                  />
                  <rect
                    x={ent.x}
                    y={ent.y}
                    width={ent.w}
                    height={headerH}
                    fill={isSelected ? '#C6EAF1' : '#DDF3F7'}
                    stroke={isSelected ? '#2F7D8F' : '#4BA3B5'}
                    strokeWidth={0.8}
                  />
                  <circle cx={ent.x + 14} cy={ent.y + headerH / 2} r={7} fill="#FFFFFF" stroke="#2F7D8F" strokeWidth={0.9} />
                  <text x={ent.x + 14} y={ent.y + headerH / 2 + 3} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="#1A1916">
                    C
                  </text>
                  {ent.stereotype && (
                    <text x={ent.x + 28} y={ent.y + 12} fontSize={8.5} fill="#0369A1" fontFamily="IBM Plex Mono, monospace">
                      {ent.stereotype}
                    </text>
                  )}
                  <text x={ent.x + 28} y={ent.y + (ent.stereotype ? 26 : 16)} fontSize={11.5} fontWeight={700} fill="#0F172A">
                    {ent.name}
                  </text>
                  {ent.attributes.map((attr, i) => (
                    <text
                      key={attr}
                      x={ent.x + 8}
                      y={ent.y + headerH + 12.5 + i * 13.5}
                      fontSize={9.4}
                      fill="#1E293B"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {attr}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-4 rounded-md border border-[#E4E2DC] bg-[#F7F6F2] p-3.5 text-[13px]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <span className="text-[11px] uppercase tracking-wide text-[#66645D]">
                Пакет: {selected.pkg}
              </span>
              <h4 className="font-display text-[15px] font-bold text-[#1A1916]">
                {selected.name} {selected.stereotype ? <span className="font-mono text-[11px] font-normal text-[#0369A1]">{selected.stereotype}</span> : null}
              </h4>
            </div>
            <div className="text-[12px] text-[#55534D]">
              Сценарии:{' '}
              <span className="font-mono text-[#0369A1]">
                {selected.usedInScenarios.map((sid) => SCENARIOS.find((s) => s.id === sid)?.code ?? sid).join(', ')}
              </span>
            </div>
          </div>
          {selected.note && <p className="mt-1.5 text-[12.5px] text-[#0C4A6E]">{selected.note}</p>}
        </div>
      </div>

      {/* Polukhina-style Relations Table */}
      <div className="overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
        <div className="border-b border-[#E4E2DC] bg-[#FAF9F5] px-4 py-2.5 text-[13px] font-semibold text-[#1A1916]">
          Основные связи между сущностями
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[#E4E2DC] text-[11.5px] text-[#55534D]">
                <th className="px-4 py-2 font-semibold">Связь</th>
                <th className="px-4 py-2 font-semibold">Кратность</th>
                <th className="px-4 py-2 font-semibold">Пояснение</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EFEA]">
              {UML_RELATIONS.map((r, i) => {
                const a = UML_ENTITIES.find((e) => e.id === r.from)?.name ?? r.from;
                const b = UML_ENTITIES.find((e) => e.id === r.to)?.name ?? r.to;
                return (
                  <tr key={i}>
                    <td className="whitespace-nowrap px-4 py-2 font-medium text-[#1A1916]">
                      {a} — {b}
                    </td>
                    <td className="whitespace-nowrap px-4 py-2 font-mono text-[12px] text-[#0369A1]">
                      {r.fromCard} : {r.toCard}
                    </td>
                    <td className="px-4 py-2 text-[#4C4A45]">{r.explanation}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
