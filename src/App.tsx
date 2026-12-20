import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Download, X } from 'lucide-react';
import { SECTIONS } from './data/fssData';
import type { NavGroupId, SectionId } from './types/fss';
import { TopBar } from './components/TopBar';
import { SectionHeader } from './components/SectionHeader';
import { TraceabilityPanel } from './components/TraceabilityPanel';
import { ExportDrawer } from './components/ExportDrawer';
import { FoundationSection } from './components/sections/FoundationSections';
import { QualitySection, ScenariosSection } from './components/sections/ScenariosAndQuality';
import { DeliverySection } from './components/sections/DeliverySections';
import {
  BbwDiagram,
  ContextDiagram,
  DeploymentDiagram,
} from './components/diagrams/ArchiMateDiagrams';
import { UmlClassDiagram } from './components/diagrams/UmlClassDiagram';
import { StateMachineViewer } from './components/diagrams/StateMachineViewer';
import { AccountingMachine } from './components/diagrams/AccountingMachine';
import { WireframesView } from './components/diagrams/WireframesView';

const GROUP_FIRST_SECTION: Record<NavGroupId, SectionId> = {
  overview: 's1',
  scenarios: 's6',
  architecture: 's8',
  data: 's10',
  delivery: 's15',
};

const GROUP_LABELS: Record<NavGroupId, string> = {
  overview: 'Обзор и границы',
  scenarios: 'Сценарии и качество',
  architecture: 'Структура и узлы',
  data: 'Данные, учёт и UI',
  delivery: 'Технологии и запуск',
};

export default function App() {
  const [activeId, setActiveId] = useState<SectionId>('s1');
  const [traceOpen, setTraceOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeIdx = SECTIONS.findIndex((s) => s.id === activeId);
  const activeSection = SECTIONS[activeIdx] ?? SECTIONS[0];
  const prevSection = activeIdx > 0 ? SECTIONS[activeIdx - 1] : null;
  const nextSection = activeIdx < SECTIONS.length - 1 ? SECTIONS[activeIdx + 1] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeId]);

  const navigate = (id: SectionId) => {
    setActiveId(id);
    setMobileMenuOpen(false);
  };

  const renderSection = () => {
    switch (activeId) {
      case 's1':
      case 's2':
      case 's3':
      case 's4':
      case 's5':
        return <FoundationSection sectionId={activeId} onNavigate={navigate} />;
      case 's6':
        return <ScenariosSection />;
      case 's7':
        return <QualitySection />;
      case 's8':
        return (
          <div>
            <SectionHeader
              section={activeSection}
              subtitle="Веб-интерфейс, 6 функциональных модулей BBW (Рис. 1–8), Таблицы 1–2, п. 8.6 и сравнение с вашим черновиком."
            />
            <div className="space-y-5">
              <ContextDiagram />
              <BbwDiagram />
            </div>
          </div>
        );
      case 's9':
        return (
          <div>
            <SectionHeader
              section={activeSection}
              subtitle="Топология VPS веб-сервера, сервера приложения (Django, 6 модулей BBW), БД (PostgreSQL) и хранилища WAL — с таблицей узлов."
            />
            <DeploymentDiagram />
          </div>
        );
      case 's10':
        return (
          <div>
            <SectionHeader
              section={activeSection}
              subtitle="UML-диаграмма классов в пакетах (PlantUML / SM Lab): «ВерсияУслуги», «РегистрацияТС», «Перемойка» и таблица связей."
            />
            <UmlClassDiagram />
          </div>
        );
      case 's11':
        return (
          <div>
            <SectionHeader
              section={activeSection}
              subtitle="3 отдельные диаграммы состояний (Запись, Заказ-наряд с перемойкой, Кассовая смена), симулятор и таблица соответствия С1–С6."
            />
            <StateMachineViewer />
          </div>
        );
      case 's12':
        return (
          <div>
            <SectionHeader
              section={activeSection}
              subtitle="Схема движения расходных материалов + таблица учёта (стиль Polukhina) и Учётное Ядро с симулятором и дельта-проводками (Л6)."
            />
            <AccountingMachine />
          </div>
        );
      case 's13':
        return (
          <div>
            <SectionHeader
              section={activeSection}
              subtitle="Карта экранов UI, связи между рабочими местами, матрица действий по 4 ролям и цели каждого экрана (стиль Polukhina)."
            />
            <WireframesView />
          </div>
        );
      case 's15':
      case 's16':
      case 's17':
        return <DeliverySection sectionId={activeId} />;
      default:
        return null;
    }
  };

  const renderRailContent = () => {
    const groups: NavGroupId[] = ['overview', 'scenarios', 'architecture', 'data', 'delivery'];
    return (
      <div className="space-y-5">
        {groups.map((grp) => (
          <div key={grp}>
            <div className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#7A7770]">
              {GROUP_LABELS[grp]}
            </div>
            <ul className="space-y-0.5">
              {SECTIONS.filter((s) => s.group === grp).map((sec) => {
                const isActive = sec.id === activeId;
                return (
                  <li key={sec.id}>
                    <button
                      type="button"
                      onClick={() => navigate(sec.id)}
                      className={`flex w-full items-baseline gap-2.5 rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors ${
                        isActive
                          ? 'bg-white font-semibold text-[#1A1916] ring-1 ring-[#E4E2DC]'
                          : 'text-[#4C4A45] hover:bg-[#EEEDE7] hover:text-[#1A1916]'
                      }`}
                    >
                      <span
                        className={`w-5 shrink-0 font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-[#0369A1]' : 'text-[#8A877F]'
                        }`}
                      >
                        {sec.num}
                      </span>
                      <span className="truncate">{sec.shortTitle}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <div className="space-y-3 border-t border-[#E4E2DC] px-2.5 pt-3">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setExportOpen(true);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-[#1A1916] bg-[#1A1916] px-3 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#2E2C27]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Экспорт (.docx / .drawio)</span>
          </button>
          <p className="text-[11px] leading-relaxed text-[#7A7770]">
            Нумерация 1–13, 15–17 соответствует шаблону задания (пункт 14 пропущен в исходной рубрике).
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#1A1916]">
      <TopBar
        activeGroup={activeSection.group}
        onSelectGroup={(grp) => navigate(GROUP_FIRST_SECTION[grp])}
        onOpenTraceability={() => setTraceOpen(true)}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
      />

      {/* Mobile chapter drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="flex h-full w-72 flex-col border-r border-[#E4E2DC] bg-[#F7F6F2] p-4 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-[15px] font-bold">Оглавление FSS</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Закрыть оглавление"
                className="rounded-md border border-[#E4E2DC] bg-white p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{renderRailContent()}</div>
          </div>
          <button
            type="button"
            aria-label="Закрыть фон"
            className="flex-1 bg-[#1A1916]/30"
            onClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}

      <div className="mx-auto flex max-w-[1440px] gap-8 px-4 py-7 sm:px-6">
        {/* Desktop left chapter rail */}
        <aside
          aria-label="Оглавление разделов"
          className="hidden w-60 shrink-0 lg:block"
        >
          <div className="sticky top-[76px] max-h-[calc(100vh-100px)] overflow-y-auto pr-2">
            {renderRailContent()}
          </div>
        </aside>

        {/* Main section view */}
        <main className="min-w-0 flex-1 pb-12">
          {renderSection()}

          {/* Prev / Next pagination */}
          <nav
            aria-label="Переход между разделами"
            className="mt-10 flex flex-col justify-between gap-3 border-t border-[#E4E2DC] pt-6 sm:flex-row"
          >
            {prevSection ? (
              <button
                type="button"
                onClick={() => navigate(prevSection.id)}
                className="flex items-center gap-3 rounded-lg border border-[#E4E2DC] bg-white px-4 py-3 text-left transition-colors hover:bg-[#FAF9F5]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-[#66645D]" />
                <div>
                  <div className="font-mono text-[11px] text-[#66645D]">
                    Раздел {prevSection.num}
                  </div>
                  <div className="text-[13.5px] font-semibold text-[#1A1916]">
                    {prevSection.shortTitle}
                  </div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextSection && (
              <button
                type="button"
                onClick={() => navigate(nextSection.id)}
                className="flex items-center justify-end gap-3 rounded-lg border border-[#E4E2DC] bg-white px-4 py-3 text-right transition-colors hover:bg-[#FAF9F5]"
              >
                <div>
                  <div className="font-mono text-[11px] text-[#66645D]">
                    Раздел {nextSection.num}
                  </div>
                  <div className="text-[13.5px] font-semibold text-[#1A1916]">
                    {nextSection.shortTitle}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#66645D]" />
              </button>
            )}
          </nav>
        </main>
      </div>

      <TraceabilityPanel
        open={traceOpen}
        onClose={() => setTraceOpen(false)}
        onJump={navigate}
      />
      <ExportDrawer
        open={exportOpen}
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}
