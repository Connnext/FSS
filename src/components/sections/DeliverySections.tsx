import {
  DEPLOYMENT_ENV_TABLE,
  MILESTONES,
  SECTIONS,
  SHARED_SPECIALISTS,
  TEAM_PROCESS_ITEMS,
  TEAM_UNITS,
  TECH_CHOICES,
} from '../../data/fssData';
import { SectionHeader } from '../SectionHeader';
import { RoadmapDiagram, TeamsDiagram } from '../diagrams/ArchiMateDiagrams';

export function DeliverySection({ sectionId }: { sectionId: 's15' | 's16' | 's17' }) {
  const meta = SECTIONS.find((s) => s.id === sectionId)!;

  if (sectionId === 's15') {
    return (
      <div>
        <SectionHeader
          section={meta}
          subtitle="Таблица технологий под стек Python / Django / PostgreSQL / Nginx / Gunicorn с явной привязкой к атрибутам качества."
        />

        <div className="overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#E4E2DC] bg-[#FAF9F5] text-[11.5px] text-[#55534D]">
                  <th className="px-4 py-3 font-semibold">Технология</th>
                  <th className="px-4 py-3 font-semibold">Роль в системе</th>
                  <th className="px-4 py-3 font-semibold">Причина выбора и атрибут качества</th>
                  <th className="px-4 py-3 font-semibold">Связь</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EFEA]">
                {TECH_CHOICES.map((tc) => (
                  <tr key={tc.technology}>
                    <td className="px-4 py-3 font-semibold text-[#1A1916]">{tc.technology}</td>
                    <td className="px-4 py-3 text-[#3D3B36]">{tc.role}</td>
                    <td className="px-4 py-3 text-[#4C4A45]">{tc.rationale}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-[12px] text-[#66645D]">
                      {tc.checkedBy}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 rounded-lg border border-[#E4E2DC] bg-white px-4 py-3 text-[13px] text-[#4C4A45]">
          Производительность проверяется на конфигурации из раздела 9 по критерию дерева качества
          (раздел 7): при 10 одновременных сессиях не менее 95 % ключевых операций выполняются за ≤ 2 секунды.
        </p>
      </div>
    );
  }

  if (sectionId === 's16') {
    return (
      <div>
        <SectionHeader
          section={meta}
          subtitle="2 функциональные команды (2 участника — по 1 в каждой), закрепление 6 модулей BBW и контракт на стыке команд."
        />

        <div className="space-y-4">
          <TeamsDiagram />

          <div className="grid gap-4 md:grid-cols-2">
            {TEAM_UNITS.map((team) => (
              <article key={team.id} className="rounded-lg border border-[#E4E2DC] bg-white p-4">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-[15px] font-bold text-[#1A1916]">
                    {team.name} — {team.shortTitle}
                  </h2>
                  <span className="font-mono text-[11.5px] text-[#0369A1]">{team.size}</span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[#3D3B36]">{team.interaction}</p>
              </article>
            ))}
          </div>

          <div>
            <div className="mb-2 text-[12px] font-semibold text-[#66645D]">
              Общие компетенции (совмещаются участниками 2 команд — итого 2 человека, без раздувания штата)
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {SHARED_SPECIALISTS.map((sp) => (
                <div key={sp.role} className="rounded-lg border border-[#E4E2DC] bg-white p-4">
                  <div className="text-[13.5px] font-semibold text-[#1A1916]">{sp.role}</div>
                  <p className="mt-1 text-[12px] text-[#4C4A45]">{sp.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
            <div className="border-b border-[#E4E2DC] bg-[#FAF9F5] px-4 py-2.5 text-[13px] font-semibold text-[#1A1916]">
              Взаимодействие команд и контракт данных на стыке
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12.5px]">
                <thead>
                  <tr className="border-b border-[#E4E2DC] text-[11.5px] text-[#55534D]">
                    <th className="w-56 px-4 py-2.5 font-semibold">Область</th>
                    <th className="px-4 py-2.5 font-semibold">Правило работы</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EFEA]">
                  {TEAM_PROCESS_ITEMS.map((item) => (
                    <tr key={item.area}>
                      <td className="px-4 py-2.5 font-semibold text-[#1A1916]">{item.area}</td>
                      <td className="px-4 py-2.5 text-[#3D3B36]">{item.rule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
        subtitle="Дорожная карта внедрения, среды Dev / Test / Prod и пошаговый порядок запуска на VPS."
      />

      <div className="space-y-4">
        <RoadmapDiagram />

        <div className="overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
          <div className="border-b border-[#E4E2DC] bg-[#FAF9F5] px-4 py-2.5 text-[13px] font-semibold text-[#1A1916]">
            Среды развёртывания и порядок запуска системы
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-[#E4E2DC] text-[11.5px] text-[#55534D]">
                  <th className="w-56 px-4 py-2.5 font-semibold">Параметр</th>
                  <th className="px-4 py-2.5 font-semibold">Описание</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EFEA]">
                {DEPLOYMENT_ENV_TABLE.map((row) => (
                  <tr key={row.area}>
                    <td className="px-4 py-2.5 font-semibold text-[#1A1916]">{row.area}</td>
                    <td className="px-4 py-2.5 text-[#3D3B36]">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {MILESTONES.map((ms) => (
            <article key={ms.id} className="rounded-lg border border-[#E4E2DC] bg-white p-4">
              <div className="flex flex-wrap items-center gap-x-2 text-[11px] font-medium uppercase tracking-wide text-[#66645D]">
                <span className="font-mono text-[#0369A1]">{ms.version}</span>
                <span aria-hidden="true">·</span>
                <span>{ms.timeframe}</span>
              </div>
              <h2 className="mt-1 font-display text-[15px] font-bold text-[#1A1916]">{ms.plateau}</h2>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#3D3B36]">{ms.demoResult}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
