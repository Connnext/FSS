import { useState } from 'react';
import { SCENARIOS, WIREFRAME_SCREENS } from '../../data/fssData';
import { DiagramToolbar } from '../DiagramToolbar';

export function WireframesView() {
  const [selectedId, setSelectedId] = useState<string>(WIREFRAME_SCREENS[0].id);
  const selected = WIREFRAME_SCREENS.find((w) => w.id === selectedId) ?? WIREFRAME_SCREENS[0];

  const cardPositions: Record<string, { x: number; y: number; w: number; h: number }> = {
    scr_booking: { x: 20, y: 20, w: 220, h: 158 },
    scr_orders: { x: 290, y: 20, w: 220, h: 158 },
    scr_washer: { x: 560, y: 20, w: 210, h: 158 },
    scr_cash: { x: 20, y: 235, w: 220, h: 158 },
    scr_inventory: { x: 290, y: 235, w: 220, h: 158 },
    scr_reports: { x: 560, y: 235, w: 210, h: 158 },
    scr_catalog: { x: 290, y: 424, w: 220, h: 132 },
  };

  return (
    <div className="space-y-4">
      {/* Polukhina-style Screen Navigation Map */}
      <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-[15px] font-semibold text-[#1A1916]">
              Карта экранов пользовательского интерфейса (связь со сценариями С1–С6)
            </h3>
            <p className="text-[12px] text-[#66645D]">
              Кликните по любому экрану, чтобы посмотреть его цель и состав элементов ниже
            </p>
          </div>
          <DiagramToolbar diagramId="fig13_ui_map" fileBase="13_UI_karta_ekranov" />
        </div>

        <div className="diagram-scroll overflow-x-auto">
          <svg data-diagram-id="fig13_ui_map" viewBox="0 0 980 572" className="min-w-[820px] w-full" role="img" aria-label="Карта экранов автомойки">
            <defs>
              <marker id="uiA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
              </marker>
            </defs>

            {/* Arrows between screens */}
            <line x1={240} y1={99} x2={290} y2={99} stroke="#334155" strokeWidth={1.1} markerEnd="url(#uiA)" />
            <text x={265} y={91} textAnchor="middle" fontSize={8.5} fill="#334155">Запись →</text>

            <line x1={510} y1={99} x2={560} y2={99} stroke="#334155" strokeWidth={1.1} markerEnd="url(#uiA)" />
            <text x={535} y={91} textAnchor="middle" fontSize={8.5} fill="#334155">Назначение</text>

            <path d="M 400 178 L 400 205 L 130 205 L 130 235" fill="none" stroke="#334155" strokeWidth={1.1} markerEnd="url(#uiA)" />
            <text x={260} y={199} textAnchor="middle" fontSize={8.5} fill="#334155">Готовность → оплата и чек</text>

            <path d="M 665 178 L 665 205 L 400 205 L 400 235" fill="none" stroke="#334155" strokeWidth={1.1} markerEnd="url(#uiA)" />
            <text x={535} y={199} textAnchor="middle" fontSize={8.5} fill="#334155">Списание химии</text>

            <line x1={510} y1={314} x2={560} y2={314} stroke="#334155" strokeWidth={1.1} markerEnd="url(#uiA)" />
            <path d="M 240 314 L 265 314 L 265 398 L 665 398 L 665 393" fill="none" stroke="#334155" strokeWidth={1.1} markerEnd="url(#uiA)" />
            <text x={450} y={411} textAnchor="middle" fontSize={8.5} fill="#334155">Итоги смены → отчёты владельца</text>

            <path d="M 560 490 L 510 490" fill="none" stroke="#334155" strokeWidth={1.1} />
            <line x1={665} y1={393} x2={665} y2={490} stroke="#334155" strokeWidth={1.1} />
            <line x1={665} y1={490} x2={510} y2={490} stroke="#334155" strokeWidth={1.1} markerEnd="url(#uiA)" />

            {/* Screen Cards (Polukhina rounded white cards unified with DIAGRAM_PALETTE) */}
            {WIREFRAME_SCREENS.map((scr) => {
              const box = cardPositions[scr.id];
              if (!box) return null;
              const isSelected = scr.id === selected.id;
              const scLabels = scr.scenarios
                .map((sid) => SCENARIOS.find((s) => s.id === sid)?.code ?? sid)
                .join(', ');
              return (
                <g key={scr.id} onClick={() => setSelectedId(scr.id)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={box.x}
                    y={box.y}
                    width={box.w}
                    height={box.h}
                    rx={12}
                    fill="#FFFFFF"
                    stroke={isSelected ? '#2F7D8F' : '#4BA3B5'}
                    strokeWidth={isSelected ? 2.4 : 1.3}
                  />
                  <text x={box.x + box.w / 2} y={box.y + 22} textAnchor="middle" fontSize={10.5} fontWeight={700} fill="#1A1916">
                    {scr.title}
                  </text>
                  <text x={box.x + box.w / 2} y={box.y + 37} textAnchor="middle" fontSize={9.5} fontWeight={600} fill="#2F7D8F">
                    Сценарии: {scLabels}
                  </text>
                  <line x1={box.x + 12} y1={box.y + 46} x2={box.x + box.w - 12} y2={box.y + 46} stroke="#C6EAF1" strokeWidth={1} />
                  {scr.items.slice(0, 4).map((it, idx) => (
                    <text key={it} x={box.x + box.w / 2} y={box.y + 68 + idx * 21} textAnchor="middle" fontSize={9.2} fill="#334155">
                      {it}
                    </text>
                  ))}
                </g>
              );
            })}

            {/* Right column: Действия по ролям (matching Polukhina section 13) */}
            <text x={800} y={48} fontSize={12} fontWeight={700} fill="#1A1916">Действия по ролям</text>
            {[
              { r: 'Клиент', d: ['Онлайн-запись на слот', 'Выбор услуг и времени', 'Уведомления о готовности'] },
              { r: 'Администратор', d: ['Живая очередь и посты', 'Заказ-наряды и перемойки', 'Оплата, чек ККТ, смены', 'Склад и инвентаризация'] },
              { r: 'Мойщик', d: ['Просмотр назначенных работ', 'Старт и завершение услуг'] },
              { r: 'Владелец', d: ['Отчёты по периоду', 'Начисления и выплаты', 'Версии услуг и нормы'] },
            ].map((block, idx) => {
              const by = 78 + idx * 102;
              return (
                <g key={block.r}>
                  <text x={800} y={by} fontSize={10.5} fontWeight={700} fill="#1A1916">{block.r}</text>
                  {block.d.map((line, li) => (
                    <text key={line} x={800} y={by + 16 + li * 15} fontSize={9.5} fill="#334155">
                      • {line}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Selected Screen Specification Card */}
      <div className="rounded-lg border border-[#E4E2DC] bg-white p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#66645D]">
              Детализация экрана · Роль: {selected.role}
            </div>
            <h3 className="font-display text-[17px] font-bold text-[#1A1916]">{selected.title}</h3>
          </div>
          <div className="font-mono text-[12px] text-[#0369A1]">
            {selected.scenarios.map((sid) => SCENARIOS.find((s) => s.id === sid)?.code ?? sid).join(', ')}
          </div>
        </div>
        <p className="mt-1.5 text-[13.5px] text-[#3D3B36]">
          <strong className="font-semibold text-[#1A1916]">Цель экрана:</strong> {selected.goal}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-[#F0EFEA] pt-3 text-[12.5px] text-[#4C4A45]">
          {selected.items.map((it, i) => (
            <span key={it}>
              <span className="font-mono text-[#0369A1] mr-1">{i + 1}.</span>
              {it}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
