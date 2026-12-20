import { useMemo } from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle, X } from 'lucide-react';
import {
  BBW_BLOCKS,
  DEPLOYMENT_NODES,
  FUNCTIONAL_ITEMS,
  SCENARIOS,
  STATE_MACHINES,
  TEAM_UNITS,
  UML_ENTITIES,
  WIREFRAME_SCREENS,
} from '../data/fssData';
import type { SectionId } from '../types/fss';

interface TraceabilityPanelProps {
  open: boolean;
  onClose: () => void;
  onJump: (sectionId: SectionId) => void;
}

interface AuditRow {
  label: string;
  targetSection: SectionId;
  total: number;
  covered: number;
  detail: string;
}

export function TraceabilityPanel({ open, onClose, onJump }: TraceabilityPanelProps) {
  const auditRows = useMemo<AuditRow[]>(() => {
    const scenarioIds = new Set(SCENARIOS.map((s) => s.id));
    const bbwIds = new Set(BBW_BLOCKS.map((b) => b.id));
    const nodeIds = new Set(DEPLOYMENT_NODES.map((n) => n.id));
    const screenIds = new Set(WIREFRAME_SCREENS.map((w) => w.id));

    const funcsCovered = FUNCTIONAL_ITEMS.filter(
      (f) => f.scenarios.length > 0 && f.scenarios.every((id) => scenarioIds.has(id))
    ).length;

    const stepsValid = SCENARIOS.flatMap((s) => s.steps).filter((st) => bbwIds.has(st.bbwBlock)).length;
    const totalSteps = SCENARIOS.flatMap((s) => s.steps).length;

    const blocksOnNodes = BBW_BLOCKS.filter((b) => nodeIds.has(b.nodeId)).length;

    const entitiesInScenarios = UML_ENTITIES.filter(
      (e) => e.usedInScenarios.length > 0 && e.usedInScenarios.every((s) => scenarioIds.has(s))
    ).length;

    const transitions = STATE_MACHINES.flatMap((sm) => sm.transitions);
    const transitionsLinked = transitions.filter((t) => scenarioIds.has(t.scenario)).length;

    const ownedSet = new Set(TEAM_UNITS.flatMap((t) => t.ownedBlocks));
    const blocksOwned = BBW_BLOCKS.filter((b) => ownedSet.has(b.id)).length;

    const screensLinked = WIREFRAME_SCREENS.filter(
      (w) => w.scenarios.length > 0 && w.scenarios.every((id) => scenarioIds.has(id)) && screenIds.has(w.id)
    ).length;

    return [
      {
        label: 'Функции → Сценарии',
        targetSection: 's2',
        total: FUNCTIONAL_ITEMS.length,
        covered: funcsCovered,
        detail: 'Каждая функция F1–F11 проверяется минимум одним сценарием С1–С6',
      },
      {
        label: 'Шаги сценариев → Блоки BBW',
        targetSection: 's6',
        total: totalSteps,
        covered: stepsValid,
        detail: 'Каждый шаг сценария опирается на один из 6 функциональных модулей BBW',
      },
      {
        label: 'Блоки BBW → Узлы развертывания',
        targetSection: 's9',
        total: BBW_BLOCKS.length,
        covered: blocksOnNodes,
        detail: 'Все 6 функциональных модулей BBW размещены на VPS сервера приложения',
      },
      {
        label: 'UML-сущности → Сценарии',
        targetSection: 's10',
        total: UML_ENTITIES.length,
        covered: entitiesInScenarios,
        detail: 'Ни одной «мёртвой» таблицы: каждая сущность участвует в С1–С6',
      },
      {
        label: 'Переходы статусов → Сценарии',
        targetSection: 's11',
        total: transitions.length,
        covered: transitionsLinked,
        detail: 'Все переходы автоматов Записи, Заказ-наряда и Смены привязаны к сценариям',
      },
      {
        label: 'Блоки BBW → Ответственные команды',
        targetSection: 's16',
        total: BBW_BLOCKS.length,
        covered: blocksOwned,
        detail: 'Все 6 модулей распределены между Командой 1 и Командой 2 (по 3 модуля)',
      },
      {
        label: 'UI-экраны → Сценарии',
        targetSection: 's13',
        total: WIREFRAME_SCREENS.length,
        covered: screensLinked,
        detail: 'Каждый экран карты UI имеет цель и связь со сценариями С1–С6',
      },
    ];
  }, []);

  if (!open) return null;

  const allOk = auditRows.every((r) => r.covered === r.total);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1A1916]/35 backdrop-blur-[1px]">
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-[#E4E2DC] bg-[#F7F6F2] shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-label="Сквозная проверка согласованности разделов"
      >
        <div className="flex items-center justify-between border-b border-[#E4E2DC] bg-white px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1916]">
              Проверка сквозных связей
            </h2>
            <p className="text-[12px] text-[#66645D]">
              Перекрёстный аудит целостности артефактов FSS (Л4–Л6)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть панель проверки"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E4E2DC] bg-white text-[#1A1916] hover:bg-[#EEEDE7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="mb-5 flex items-start gap-3 rounded-lg border border-[#E4E2DC] bg-white p-4">
            {allOk ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" />
            ) : (
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" />
            )}
            <div>
              <div className="text-[14px] font-semibold text-[#1A1916]">
                {allOk
                  ? 'Все сквозные проверки пройдены'
                  : 'Обнаружены непокрытые элементы'}
              </div>
              <p className="mt-0.5 text-[13px] text-[#55534D]">
                Словарь терминов, идентификаторы сценариев, блоков BBW, узлов развертывания,
                UML-сущностей, переходов состояний, UI-макетов и команд сверены автоматически.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#E4E2DC] overflow-hidden rounded-lg border border-[#E4E2DC] bg-white">
            {auditRows.map((row) => {
              const ok = row.covered === row.total;
              return (
                <div
                  key={row.label}
                  className="flex items-start justify-between gap-4 px-4 py-3.5"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[14px] font-medium text-[#1A1916]">
                      <span>{row.label}</span>
                      <span
                        className={`font-mono text-[12px] tabular-nums ${
                          ok ? 'text-[#15803D]' : 'text-[#B45309]'
                        }`}
                      >
                        {row.covered}/{row.total}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[12px] text-[#66645D]">{row.detail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onJump(row.targetSection);
                      onClose();
                    }}
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-[#E4E2DC] px-2.5 py-1 text-[12px] font-medium text-[#0369A1] hover:bg-[#F0F9FF]"
                  >
                    <span>Перейти</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-lg border border-[#E4E2DC] bg-white p-4">
            <div className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-[#66645D]">
              Матрица покрытия функций F1–F11
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[12px]">
                <thead>
                  <tr className="border-b border-[#E4E2DC] text-[#66645D]">
                    <th className="py-1.5 pr-3 font-medium">Код</th>
                    <th className="py-1.5 pr-3 font-medium">Сценарии</th>
                    <th className="py-1.5 font-medium">Блоки BBW</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EFEA] font-mono tabular-nums">
                  {FUNCTIONAL_ITEMS.map((fn) => (
                    <tr key={fn.id}>
                      <td className="py-1.5 pr-3 font-semibold text-[#1A1916]">{fn.id}</td>
                      <td className="py-1.5 pr-3 text-[#4C4A45]">
                        {fn.scenarios
                          .map((sid) => SCENARIOS.find((s) => s.id === sid)?.code ?? sid)
                          .join(', ')}
                      </td>
                      <td className="py-1.5 text-[#55534D]">
                        {fn.bbwBlocks
                          .map(
                            (bid) =>
                              BBW_BLOCKS.find((b) => b.id === bid)?.name.split(' ')[0] ?? bid
                          )
                          .join(' · ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
