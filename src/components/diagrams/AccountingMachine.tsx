import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  ACCOUNTING_ACCOUNTS,
  ACCOUNTING_EVENTS,
  DELTA_EXAMPLES,
} from '../../data/fssData';
import type { AccountingAccount, AccountingEventTemplate } from '../../types/fss';
import { DiagramToolbar } from '../DiagramToolbar';

interface LedgerEntry {
  seq: number;
  time: string;
  eventTitle: string;
  postingClass: string;
  creditAccountId: string;
  debitAccountId: string;
  amount: number;
  unit: 'л' | '₽';
  docType: string;
  analyticsTag: string;
}

const INITIAL_ENTRIES: LedgerEntry[] = [
  { seq: 1, time: '08:10', eventTitle: 'Поступление шампуня (+20 л)', postingClass: 'Поступление', creditAccountId: 'ext_supplier', debitAccountId: 'mat_stock', amount: 20, unit: 'л', docType: 'Поступление', analyticsTag: 'Автошампунь · С5' },
  { seq: 2, time: '09:30', eventTitle: 'Списание по норме заказа (0.5 л)', postingClass: 'Нормативное списание', creditAccountId: 'mat_stock', debitAccountId: 'ext_used', amount: 0.5, unit: 'л', docType: 'Заказ-наряд', analyticsTag: 'Статья: норма · С1/С2' },
  { seq: 3, time: '09:32', eventTitle: 'Оплата наличными (+1 200 ₽)', postingClass: 'Выручка (наличные)', creditAccountId: 'ext_rev', debitAccountId: 'acc_cash', amount: 1200, unit: '₽', docType: 'Оплата / чек ККТ', analyticsTag: 'Наличные · С4' },
  { seq: 4, time: '10:15', eventTitle: 'Списание на перемойку (0.3 л)', postingClass: 'Перемойка', creditAccountId: 'mat_stock', debitAccountId: 'ext_used', amount: 0.3, unit: 'л', docType: 'Перемойка', analyticsTag: 'Статья: перемойка · С3' },
];

const EIGHT_PROPERTIES = [
  { name: 'Адекватность', desc: 'Учёт отражает реальные остатки химии, кассу смены и начисления мойщикам.' },
  { name: 'Полнота', desc: 'Каждое поступление, заказ-наряд, перемойка и инвентаризация фиксируются операцией.' },
  { name: 'Непротиворечивость', desc: 'Входящий остаток + Оборот Дт − Оборот Кт = Исходящий остаток.' },
  { name: 'Согласованность', desc: 'Единые термины (версия услуги, заказ-наряд, перемойка, смена) во всех разделах.' },
  { name: 'Своевременность', desc: 'Расход и начисление считаются сразу при завершении заказа-наряда.' },
  { name: 'Достоверность', desc: 'Инвентаризация (С5) и сверка наличных (С4) выявляют реальные расхождения.' },
  { name: 'Консервативность', desc: 'Прошлые смены и версии услуг не перезаписываются — правки идут дельтой.' },
  { name: 'Конфиденциальность', desc: 'УЯ не имеет открытых форм прямого редактирования остатков.' },
];

export function AccountingMachine() {
  const [contour, setContour] = useState<'materials' | 'money'>('materials');
  const [entries, setEntries] = useState<LedgerEntry[]>(INITIAL_ENTRIES);
  const [trackedAccountId, setTrackedAccountId] = useState<string>('mat_stock');

  const contourAccounts = ACCOUNTING_ACCOUNTS.filter((a) => a.contour === contour);
  const contourEvents = ACCOUNTING_EVENTS.filter((e) =>
    contour === 'materials' ? e.unit === 'л' : e.unit === '₽'
  );

  const handleContourChange = (next: 'materials' | 'money') => {
    setContour(next);
    setTrackedAccountId(next === 'materials' ? 'mat_stock' : 'acc_cash');
  };

  const postEvent = (ev: AccountingEventTemplate) => {
    const nextSeq = entries.length + 1;
    const mins = 20 + entries.length * 14;
    const hh = String(10 + Math.floor(mins / 60)).padStart(2, '0');
    const mm = String(mins % 60).padStart(2, '0');
    setEntries((prev) => [
      ...prev,
      {
        seq: nextSeq,
        time: `${hh}:${mm}`,
        eventTitle: ev.title,
        postingClass: ev.postingClass,
        creditAccountId: ev.creditAccountId,
        debitAccountId: ev.debitAccountId,
        amount: ev.amount,
        unit: ev.unit,
        docType: ev.docType,
        analyticsTag: ev.analyticsTag,
      },
    ]);
  };

  const accountStats = useMemo(() => {
    const map: Record<string, { debit: number; credit: number; balance: number }> = {};
    ACCOUNTING_ACCOUNTS.forEach((a) => {
      map[a.id] = { debit: 0, credit: 0, balance: 0 };
    });
    entries.forEach((en) => {
      if (map[en.debitAccountId]) {
        map[en.debitAccountId].debit += en.amount;
        map[en.debitAccountId].balance += en.amount;
      }
      if (map[en.creditAccountId]) {
        map[en.creditAccountId].credit += en.amount;
        map[en.creditAccountId].balance -= en.amount;
      }
    });
    return map;
  }, [entries]);

  const trackedAccount: AccountingAccount =
    ACCOUNTING_ACCOUNTS.find((a) => a.id === trackedAccountId) ?? contourAccounts[0];

  const stepSeries = useMemo(() => {
    const pts: { label: string; value: number }[] = [{ label: 'Нач.', value: 0 }];
    let bal = 0;
    entries.forEach((en) => {
      if (en.debitAccountId === trackedAccount.id) {
        bal += en.amount;
        pts.push({ label: en.time, value: Number(bal.toFixed(2)) });
      } else if (en.creditAccountId === trackedAccount.id) {
        bal -= en.amount;
        pts.push({ label: en.time, value: Number(bal.toFixed(2)) });
      }
    });
    return pts;
  }, [entries, trackedAccount.id]);

  const fmt = (val: number, unit: 'л' | '₽') =>
    `${Number(val.toFixed(2)).toLocaleString('ru-RU')} ${unit}`;

  return (
    <div className="space-y-6">
      {/* 1. Polukhina-style clean vertical teal-outlined flow + Summary table */}
      <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <h3 className="font-display text-[15px] font-semibold text-[#1A1916]">
            Схема движения расходных материалов (обзорный уровень)
          </h3>
          <DiagramToolbar diagramId="fig12_accounting_materials" fileBase="12_Uchet_materialov" />
        </div>

        <div className="diagram-scroll mt-3 overflow-x-auto">
          <svg data-diagram-id="fig12_accounting_materials" viewBox="0 0 760 400" className="mx-auto min-w-[600px] max-w-[740px] w-full" role="img" aria-label="Схема учёта расходных материалов">
            <defs>
              <marker id="teA" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155" />
              </marker>
            </defs>

            <circle cx={380} cy={22} r={8} fill="#1A1916" />
            <line x1={380} y1={30} x2={380} y2={62} stroke="#334155" strokeWidth={1.2} markerEnd="url(#teA)" />
            <text x={380} y={50} textAnchor="middle" fontSize={10} fill="#334155">Поступление (С5)</text>

            {/* Stadium 1 */}
            <rect x={250} y={64} width={260} height={60} rx={30} fill="#DDF3F7" stroke="#2F7D8F" strokeWidth={1.6} />
            <text x={380} y={90} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1A1916">На складе (доступно)</text>
            <text x={380} y={108} textAnchor="middle" fontSize={10} fill="#334155">учётный остаток</text>

            {/* Down to norm write-off */}
            <line x1={380} y1={124} x2={380} y2={176} stroke="#334155" strokeWidth={1.2} markerEnd="url(#teA)" />
            <text x={380} y={154} textAnchor="middle" fontSize={10} fill="#334155">Завершение заказа (С1, С2)</text>

            <rect x={250} y={178} width={260} height={60} rx={30} fill="#FFFFFF" stroke="#4BA3B5" strokeWidth={1.6} />
            <text x={380} y={204} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1A1916">Списано по норме</text>
            <text x={380} y={222} textAnchor="middle" fontSize={10} fill="#334155">по версии услуги заказа</text>

            {/* Left branch: rewash */}
            <path d="M 250 94 L 112 94 L 112 208 L 248 208" fill="none" stroke="#334155" strokeWidth={1.1} markerEnd="url(#teA)" />
            <rect x={46} y={142} width={132} height={20} fill="#FFFFFF" />
            <text x={112} y={155} textAnchor="middle" fontSize={9.5} fill="#334155">Перемойка (С3, 0 ₽)</text>

            {/* Right branch: inventory surplus/correction */}
            <path d="M 510 208 L 642 208 L 642 94 L 512 94" fill="none" stroke="#334155" strokeWidth={1.1} markerEnd="url(#teA)" />
            <rect x={576} y={142} width={134} height={20} fill="#FFFFFF" />
            <text x={642} y={155} textAnchor="middle" fontSize={9.5} fill="#334155">Излишек инвент. (С5)</text>

            {/* Down to shortage */}
            <line x1={380} y1={238} x2={380} y2={292} stroke="#334155" strokeWidth={1.2} markerEnd="url(#teA)" />
            <text x={380} y={268} textAnchor="middle" fontSize={10} fill="#334155">Расхождение при инвентаризации (С5)</text>

            <rect x={250} y={294} width={260} height={60} rx={30} fill="#FEF3C7" stroke="#B45309" strokeWidth={1.5} />
            <text x={380} y={320} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#1A1916">Недостача / перерасход</text>
            <text x={380} y={338} textAnchor="middle" fontSize={10} fill="#334155">учитывается в отчётах владельца (С6)</text>

            <rect x={80} y={366} width={600} height={26} rx={3} fill="#F3F9FB" stroke="#4BA3B5" strokeWidth={0.8} />
            <text x={380} y={383} textAnchor="middle" fontSize={10} fill="#334155">
              Единица учёта — расходный материал и его количество (л/шт). Старые версии услуг не влияют на прошлые списания.
            </text>
          </svg>
        </div>

        {/* Polukhina-style table */}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border border-[#E4E2DC] text-left text-[12.5px]">
            <thead className="bg-[#FAF9F5] text-[#1A1916]">
              <tr>
                <th className="border-b border-[#E4E2DC] px-4 py-2 font-semibold">Предмет учёта</th>
                <th className="border-b border-[#E4E2DC] px-4 py-2 font-semibold">Что учитывается</th>
                <th className="border-b border-[#E4E2DC] px-4 py-2 font-semibold">Для чего</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E2DC]">
              <tr>
                <td className="px-4 py-2.5 font-semibold text-[#1A1916]">Остатки</td>
                <td className="px-4 py-2.5 text-[#3D3B36]">Учётный остаток каждого материала, наличные в открытой смене, сумма к выплате мойщикам.</td>
                <td className="px-4 py-2.5 text-[#4C4A45]">Администратор и владелец видят текущее положение дел на момент проверки.</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-[#1A1916]">Обороты</td>
                <td className="px-4 py-2.5 text-[#3D3B36]">Поступления, нормативные списания, расход на перемойки, выручка (нал/карта/СБП), начисления и выплаты за период.</td>
                <td className="px-4 py-2.5 text-[#4C4A45]">Формирование сменных итогов (С4) и отчётов владельца (С6).</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-semibold text-[#1A1916]">История операций</td>
                <td className="px-4 py-2.5 text-[#3D3B36]">Материал/счёт, вид операции, количество/сумма, дата и время, сотрудник и документ-основание.</td>
                <td className="px-4 py-2.5 text-[#4C4A45]">Разбор расхождений при инвентаризации (С5) и закрытии кассовой смены (С4).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. L6 Accounting Machine (Custis / Sportmaster Plan of Accounts + Live Simulator) */}
      <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-[15px] font-semibold text-[#1A1916]">
              Учётное Ядро (УЯ) и План счетов (нотация Custis / Sportmaster, Л6)
            </h3>
            <p className="text-[12px] text-[#66645D]">
              ОЯ (документы) зависит от УЯ (проводки Кт → Дт). УЯ не имеет прямых форм ввода.
            </p>
          </div>
          <div className="inline-flex shrink-0 self-start rounded-md border border-[#E4E2DC] bg-[#F7F6F2] p-0.5 text-[12px]">
            <button
              type="button"
              onClick={() => handleContourChange('materials')}
              className={`rounded-[4px] px-3 py-1 font-medium ${contour === 'materials' ? 'bg-[#1A1916] text-white' : 'text-[#55534D]'}`}
            >
              Материалы (л)
            </button>
            <button
              type="button"
              onClick={() => handleContourChange('money')}
              className={`rounded-[4px] px-3 py-1 font-medium ${contour === 'money' ? 'bg-[#1A1916] text-white' : 'text-[#55534D]'}`}
            >
              Деньги и начисления (₽)
            </button>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[12px] font-semibold text-[#1A1916]">Симулятор проводок (Кт → Дт)</span>
              <button
                type="button"
                onClick={() => setEntries(INITIAL_ENTRIES)}
                className="inline-flex items-center gap-1 rounded border border-[#E4E2DC] px-2 py-0.5 text-[11px] text-[#4C4A45] hover:bg-[#EEEDE7]"
              >
                <RotateCcw className="h-3 w-3" />
                Сброс
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {contourEvents.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => postEvent(ev)}
                  className="rounded-md border border-[#E4E2DC] bg-[#FAF9F5] px-3 py-2 text-left transition-colors hover:border-[#0369A1] hover:bg-[#F0F9FF]"
                >
                  <div className="text-[12.5px] font-semibold text-[#1A1916]">{ev.title}</div>
                  <div className="mt-0.5 text-[11px] text-[#55534D]">
                    Кт: {ACCOUNTING_ACCOUNTS.find((a) => a.id === ev.creditAccountId)?.name} → Дт:{' '}
                    {ACCOUNTING_ACCOUNTS.find((a) => a.id === ev.debitAccountId)?.name}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="text-[12px] text-[#4C4A45]">
                Счёт: <strong className="text-[#1A1916]">{trackedAccount.name}</strong> · {trackedAccount.signRule}
              </div>
              <select
                aria-label="Выбор отслеживаемого счёта"
                value={trackedAccount.id}
                onChange={(e) => setTrackedAccountId(e.target.value)}
                className="rounded border border-[#E4E2DC] bg-[#F7F6F2] px-2 py-1 text-[12px]"
              >
                {contourAccounts.filter((a) => a.activity !== 'external').map((a) => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
            </div>

            <StepChart points={stepSeries} unit={trackedAccount.unit} />

            <div className="mt-3 grid grid-cols-3 gap-2 rounded-md border border-[#E4E2DC] bg-[#F7F6F2] p-2.5 text-center font-mono tabular-nums">
              <div>
                <div className="font-sans text-[11px] text-[#66645D]">Оборот Дт</div>
                <div className="text-[13px] font-semibold text-[#15803D]">+{fmt(accountStats[trackedAccount.id]?.debit ?? 0, trackedAccount.unit)}</div>
              </div>
              <div>
                <div className="font-sans text-[11px] text-[#66645D]">Оборот Кт</div>
                <div className="text-[13px] font-semibold text-[#BE123C]">−{fmt(accountStats[trackedAccount.id]?.credit ?? 0, trackedAccount.unit)}</div>
              </div>
              <div>
                <div className="font-sans text-[11px] text-[#66645D]">Остаток</div>
                <div className="text-[13px] font-bold text-[#1A1916]">{fmt(accountStats[trackedAccount.id]?.balance ?? 0, trackedAccount.unit)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Delta retro-corrections + 8 Properties */}
      <div className="rounded-lg border border-[#E4E2DC] bg-white p-4 sm:p-5">
        <h3 className="font-display text-[15px] font-semibold text-[#1A1916]">
          Исправления закрытой смены через дельта-проводки (Л6)
        </h3>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead>
              <tr className="border-b border-[#E4E2DC] text-[#66645D]">
                <th className="py-2 pr-3 font-medium">Дата факта</th>
                <th className="py-2 pr-3 font-medium">Дата рег.</th>
                <th className="py-2 pr-3 font-medium">Период</th>
                <th className="py-2 pr-3 font-medium">Событие</th>
                <th className="py-2 text-right font-medium">Дельта</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EFEA]">
              {DELTA_EXAMPLES.map((row) => (
                <tr key={row.seq}>
                  <td className="py-2 pr-3 font-mono tabular-nums text-[#4C4A45]">{row.factDate}</td>
                  <td className="py-2 pr-3 font-mono tabular-nums text-[#4C4A45]">{row.regDate}</td>
                  <td className="py-2 pr-3 text-[#4C4A45]">{row.period}</td>
                  <td className="py-2 pr-3 text-[#1A1916]">{row.event} <span className="text-[#66645D]">({row.note})</span></td>
                  <td className={`py-2 text-right font-mono font-semibold tabular-nums ${row.delta.startsWith('−') ? 'text-[#BE123C]' : 'text-[#15803D]'}`}>{row.delta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {EIGHT_PROPERTIES.map((prop, i) => (
            <div key={prop.name} className="rounded border border-[#E4E2DC] bg-[#FAF9F5] p-3">
              <div className="font-mono text-[10.5px] text-[#0369A1]">{i + 1}</div>
              <div className="text-[12.5px] font-semibold text-[#1A1916]">{prop.name}</div>
              <p className="mt-0.5 text-[11.5px] leading-snug text-[#4C4A45]">{prop.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepChart({ points, unit }: { points: { label: string; value: number }[]; unit: 'л' | '₽' }) {
  const w = 540;
  const h = 180;
  const padL = 50;
  const padR = 16;
  const padT = 14;
  const padB = 28;
  const vals = points.map((p) => p.value);
  const rawMin = Math.min(0, ...vals);
  const rawMax = Math.max(unit === 'л' ? 5 : 1500, ...vals);
  const span = rawMax - rawMin || 1;
  const toX = (i: number) => points.length === 1 ? padL : padL + (i / (points.length - 1)) * (w - padL - padR);
  const toY = (v: number) => padT + ((rawMax - v) / span) * (h - padT - padB);
  const d = points
    .map((p, i) => {
      const x = toX(i);
      const y = toY(p.value);
      return i === 0 ? `M ${x} ${y}` : `L ${x} ${toY(points[i - 1].value)} L ${x} ${y}`;
    })
    .join(' ');

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="Ступенчатый график остатка">
      {[rawMin, (rawMin + rawMax) / 2, rawMax].map((tick, i) => {
        const y = toY(tick);
        return (
          <g key={i}>
            <line x1={padL} y1={y} x2={w - padR} y2={y} stroke="#E4E2DC" strokeDasharray="3 3" />
            <text x={padL - 6} y={y + 4} textAnchor="end" fontSize={9.5} fill="#66645D" fontFamily="IBM Plex Mono, monospace">
              {Number(tick.toFixed(1))}
            </text>
          </g>
        );
      })}
      <path d={d} fill="none" stroke="#2F7D8F" strokeWidth={2.2} />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={toX(i)} cy={toY(p.value)} r={3.2} fill={p.value < 0 ? '#B45309' : '#2F7D8F'} />
          {(i === 0 || i === points.length - 1 || points.length <= 6) && (
            <text x={toX(i)} y={h - 9} textAnchor="middle" fontSize={9} fill="#66645D" fontFamily="IBM Plex Mono, monospace">
              {p.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
