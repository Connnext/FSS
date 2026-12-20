import { useState } from 'react';
import {
  DOMAIN_TERMS,
  FUNCTIONAL_ITEMS,
  GROWTH_OPTIONS,
  MVP_IN_LIST,
  MVP_OUT_LIST,
  SCENARIOS,
  SECTIONS,
  SYSTEM_GOAL,
} from '../../data/fssData';
import type { SectionId } from '../../types/fss';
import { SectionHeader } from '../SectionHeader';

const CATEGORY_META = {
  other_system: { label: 'Другая система', color: '#C2410C' },
  rework_later: { label: 'Потребует переделки модели', color: '#B45309' },
  easy_growth: { label: 'Простое развитие', color: '#15803D' },
};

export function FoundationSection({
  sectionId,
  onNavigate,
}: {
  sectionId: 's1' | 's2' | 's3' | 's4' | 's5';
  onNavigate: (id: SectionId) => void;
}) {
  const [termQuery, setTermQuery] = useState('');
  const meta = SECTIONS.find((s) => s.id === sectionId)!;

  if (sectionId === 's1') {
    return (
      <div>
        <SectionHeader
          section={meta}
          subtitle="Сверено с вашим файлом 1_Tsel_i_zadachi_sistemy_GorevMA.pdf."
        />

        <div className="rounded-lg border border-[#E4E2DC] bg-white p-6">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#0369A1]">
            Уточнённая цель (одно предложение)
          </div>
          <p className="font-display text-xl font-semibold leading-snug text-[#1A1916]">
            {SYSTEM_GOAL.oneSentence}
          </p>
          <p className="mt-3 border-t border-[#F0EFEA] pt-3 text-[12.5px] text-[#66645D]">
            Исходный вариант: {SYSTEM_GOAL.originalDraft}
          </p>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#E4E2DC] bg-white p-5">
            <h2 className="font-display text-[15px] font-semibold text-[#1A1916]">
              Проблема, которую решаем
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#4C4A45]">
              {SYSTEM_GOAL.problem}
            </p>
          </div>
          <div className="rounded-lg border border-[#E4E2DC] bg-white p-5">
            <h2 className="font-display text-[15px] font-semibold text-[#1A1916]">
              Задачи системы
            </h2>
            <ul className="mt-2 space-y-2 text-[13.5px] text-[#3D3B36]">
              {SYSTEM_GOAL.tasks.map((t, i) => (
                <li key={t} className="flex gap-2">
                  <span className="font-mono text-[12px] font-semibold tabular-nums text-[#0369A1]">
                    {i + 1}.
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (sectionId === 's2') {
    return (
      <div>
        <SectionHeader
          section={meta}
          subtitle="Ваши 11 пунктов функциональности с правками согласованности к п.6 и п.8."
        />

        <div className="overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#E4E2DC] bg-[#FAF9F5] text-[11.5px] uppercase tracking-wide text-[#66645D]">
                  <th className="px-4 py-3 font-semibold">№</th>
                  <th className="px-4 py-3 font-semibold">Функция</th>
                  <th className="px-4 py-3 font-semibold">Роль</th>
                  <th className="px-4 py-3 font-semibold">Сценарии</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EFEA]">
                {FUNCTIONAL_ITEMS.map((item) => (
                  <tr key={item.id} className="hover:bg-[#FAF9F5]">
                    <td className="px-4 py-3 font-mono font-semibold tabular-nums text-[#0369A1]">
                      {item.id}
                    </td>
                    <td className="px-4 py-3 text-[#1A1916]">
                      <div>{item.text}</div>
                      {item.reviewNote && (
                        <div className="mt-1 text-[11.5px] text-[#0369A1]">{item.reviewNote}</div>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[#55534D]">{item.actor}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <button
                        type="button"
                        onClick={() => onNavigate('s6')}
                        className="font-mono text-[12px] text-[#0369A1] underline decoration-[#BAE6FD] underline-offset-2"
                      >
                        {item.scenarios
                          .map((sid) => SCENARIOS.find((s) => s.id === sid)?.code ?? sid)
                          .join(', ')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (sectionId === 's3') {
    const q = termQuery.trim().toLowerCase();
    const filtered = DOMAIN_TERMS.filter(
      (d) => !q || d.term.toLowerCase().includes(q) || d.meaning.toLowerCase().includes(q)
    );

    return (
      <div>
        <SectionHeader
          section={meta}
          subtitle="Ваши 14 терминов из PDF + 2 предложенных термина для полноты UML и учёта (Л4/Л6)."
        />

        <div className="mb-4">
          <input
            type="search"
            value={termQuery}
            onChange={(e) => setTermQuery(e.target.value)}
            placeholder="Поиск термина (пост, версия услуги, перемойка, инвентаризация)…"
            className="w-full max-w-md rounded-md border border-[#E4E2DC] bg-white px-3.5 py-2 text-[13px] text-[#1A1916] focus:border-[#0369A1] focus:outline-none"
          />
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((item) => (
            <article key={item.term} className="rounded-lg border border-[#E4E2DC] bg-white p-4">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-[15.5px] font-bold text-[#1A1916]">
                  {item.term}
                  {item.isAddedSuggestion && (
                    <span className="ml-2 font-sans text-[10.5px] font-medium text-[#0369A1]">
                      (предложено добавить)
                    </span>
                  )}
                </h2>
                <span className="text-[11px] text-[#66645D]">{item.usedIn}</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#3D3B36]">{item.meaning}</p>
              {item.contrast && (
                <p className="mt-2 border-t border-[#F0EFEA] pt-2 text-[12px] text-[#55534D]">
                  {item.contrast}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (sectionId === 's4') {
    return (
      <div>
        <SectionHeader
          section={meta}
          subtitle="Ваши реальные границы MVP (11 включённых и 12 исключённых пунктов) с разметкой по 3 категориям Л5 (слайд 87)."
        />

        <div className="grid gap-4 lg:grid-cols-5">
          <div className="rounded-lg border border-[#E4E2DC] bg-white p-5 lg:col-span-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#15803D]">
              В MVP входит ({MVP_IN_LIST.length})
            </div>
            <ul className="mt-3 space-y-2.5 text-[13px] text-[#2F2E2A]">
              {MVP_IN_LIST.map((item, idx) => (
                <li key={item} className="flex gap-2">
                  <span className="font-mono text-[12px] font-semibold tabular-nums text-[#15803D]">
                    {idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#E4E2DC] bg-white p-5 lg:col-span-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#B45309]">
              В MVP НЕ входит ({MVP_OUT_LIST.length})
            </div>
            <div className="mt-3 divide-y divide-[#F0EFEA]">
              {MVP_OUT_LIST.map((item) => {
                const cat = CATEGORY_META[item.category];
                return (
                  <div key={item.title} className="py-2.5 first:pt-1 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[13px] font-semibold text-[#1A1916]">{item.title}</h3>
                      <span className="text-[11px] font-semibold" style={{ color: cat.color }}>
                        {cat.label}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-[#4C4A45]">{item.reason}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader
        section={meta}
        subtitle="Ваши 4 сценария развития в формате «Если …, то в структуре нужно …» со связью к заложенной архитектуре."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {GROWTH_OPTIONS.map((opt) => (
          <article key={opt.id} className="rounded-lg border border-[#E4E2DC] bg-white p-5">
            <div className="font-mono text-[11px] font-semibold text-[#0369A1]">{opt.id}</div>
            <h2 className="mt-1 font-display text-[15.5px] font-bold text-[#1A1916]">
              {opt.condition}
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#3D3B36]">
              {opt.structuralChange}
            </p>
            <div className="mt-3 border-t border-[#F0EFEA] pt-2.5 text-[12.5px] text-[#4C4A45]">
              <strong className="font-medium text-[#1A1916]">Что уже готово:</strong>{' '}
              {opt.readyInArch}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
