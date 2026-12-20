import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  LineRuleType,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from 'docx';
import {
  BBW_BLOCKS,
  DELTA_EXAMPLES,
  DEPLOYMENT_ENV_TABLE,
  DEPLOYMENT_NODES,
  DOMAIN_TERMS,
  FUNCTIONAL_ITEMS,
  GROWTH_OPTIONS,
  MILESTONES,
  MVP_IN_LIST,
  MVP_OUT_LIST,
  QUALITY_BRANCHES,
  QUALITY_CONFLICTS,
  SCENARIO_BLOCK_MAPPING,
  SCENARIOS,
  SECTION8_BOUNDARIES,
  SECTIONS,
  SHARED_SPECIALISTS,
  STATE_MACHINES,
  SYSTEM_GOAL,
  TEAM_PROCESS_ITEMS,
  TEAM_UNITS,
  TECH_CHOICES,
  UML_ENTITIES,
  UML_RELATIONS,
  WEB_UI_MODULE,
  WIREFRAME_SCREENS,
} from '../data/fssData';
import type { SectionId } from '../types/fss';
import { downloadBlob, yieldToBrowser } from './diagramExport';
import { renderDiagramPngBytes } from './canvasDiagramRenderer';
import type { DrawioDiagramId } from './drawioExport';

export interface CachedPng {
  bytes: Uint8Array;
  width: number;
  height: number;
}

export type PngCache = Map<DrawioDiagramId, CachedPng>;

/**
 * Стандарт оформления документов Word для проекта FSS:
 * - Формат А4, книжная ориентация (210 × 297 мм = 11906 × 16838 twips)
 * - Поля: левое 3 см (1701), правое 1,5 см (850), верхнее 2 см (1134), нижнее 2 см (1134)
 * - Полезная ширина полосы набора: 16,5 см = 9355 twips (~623 px при 96 dpi)
 * - Шрифт везде: Times New Roman, 14 pt (size: 28), цвет чёрный (#000000)
 * - Жирное начертание ТОЛЬКО у заголовков разделов и подразделов
 * - Основной текст: по ширине, красная строка 1,25 см (709 twips), межстрочный интервал 1,5 (360)
 * - Подписи к рисункам: по центру под рисунком, обычный шрифт 14 pt, без отступа, «Рисунок N – ...»
 * - Названия таблиц: слева над таблицей, обычный шрифт 14 pt, без отступа, «Таблица N – ...»
 * - Таблицы: Table Grid, чёрные границы, без заливок и цветов, фиксированная ширина 9355 twips,
 *   явные columnWidths и cell.width, повтор заголовка на новой странице, без объединения ячеек, без жирного текста
 * - Без титульного листа, без оглавления, без колонтитулов и без номеров страниц
 */

const TNR_FONT = {
  name: 'Times New Roman',
  ascii: 'Times New Roman',
  hAnsi: 'Times New Roman',
  eastAsia: 'Times New Roman',
  cs: 'Times New Roman',
};

const BLACK = '000000';
const FONT_SIZE_14PT = 28; // half-points (14 * 2)
const LINE_1_5 = 360; // 1.5 * 240
const FIRST_LINE_INDENT = 709; // 1.25 cm
const PAGE_WIDTH = 11906; // A4 width (210 mm)
const PAGE_HEIGHT = 16838; // A4 height (297 mm)
const MARGIN_LEFT = 1701; // 3.0 cm
const MARGIN_RIGHT = 850; // 1.5 cm
const MARGIN_TOP = 1134; // 2.0 cm
const MARGIN_BOTTOM = 1134; // 2.0 cm
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT - MARGIN_RIGHT; // 9355 twips (16.5 cm)
const MAX_IMG_WIDTH_PX = 590; // fits safely inside 16.5 cm (~623 px at 96 dpi)

const GRID_BORDER = {
  style: BorderStyle.SINGLE,
  size: 4,
  color: BLACK,
};

const TABLE_BORDERS = {
  top: GRID_BORDER,
  bottom: GRID_BORDER,
  left: GRID_BORDER,
  right: GRID_BORDER,
  insideHorizontal: GRID_BORDER,
  insideVertical: GRID_BORDER,
};

interface NumberingCounters {
  fig: number;
  table: number;
}

function run(text: string, bold = false): TextRun {
  return new TextRun({
    text,
    font: TNR_FONT,
    size: FONT_SIZE_14PT,
    bold,
    italics: false,
    color: BLACK,
  });
}

function h1(text: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    keepNext: true,
    keepLines: true,
    indent: { firstLine: 0 },
    spacing: { line: LINE_1_5, lineRule: LineRuleType.AUTO, before: 0, after: 0 },
    children: [run(text, true)],
  });
}

function h2(text: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    keepNext: true,
    keepLines: true,
    indent: { firstLine: 0 },
    spacing: { line: LINE_1_5, lineRule: LineRuleType.AUTO, before: 0, after: 0 },
    children: [run(text, true)],
  });
}

function bodyParagraph(text: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: FIRST_LINE_INDENT },
    spacing: { line: LINE_1_5, lineRule: LineRuleType.AUTO, before: 0, after: 0 },
    children: [run(text, false)],
  });
}

function listItem(text: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: { firstLine: FIRST_LINE_INDENT },
    spacing: { line: LINE_1_5, lineRule: LineRuleType.AUTO, before: 0, after: 0 },
    children: [run(`– ${text}`, false)],
  });
}

function tableCaption(num: number, title: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.LEFT,
    keepNext: true,
    keepLines: true,
    indent: { firstLine: 0 },
    spacing: { line: LINE_1_5, lineRule: LineRuleType.AUTO, before: 0, after: 0 },
    children: [run(`Таблица ${num} – ${title}`, false)],
  });
}

function figureCaption(num: number, title: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    keepLines: true,
    indent: { firstLine: 0 },
    spacing: { line: LINE_1_5, lineRule: LineRuleType.AUTO, before: 0, after: 0 },
    children: [run(`Рисунок ${num} – ${title}`, false)],
  });
}

function normalizeColumnWidths(weights: number[]): number[] {
  const total = weights.reduce((acc, w) => acc + w, 0) || 1;
  const widths = weights.map((w) => Math.floor((w / total) * CONTENT_WIDTH));
  const used = widths.reduce((acc, w) => acc + w, 0);
  widths[widths.length - 1] += CONTENT_WIDTH - used;
  return widths;
}

function makeTable(
  counters: NumberingCounters,
  captionTitle: string,
  headers: string[],
  rows: string[][],
  weights?: number[]
): (Paragraph | Table)[] {
  counters.table += 1;
  const colWeights = weights && weights.length === headers.length ? weights : headers.map(() => 1);
  const colWidths = normalizeColumnWidths(colWeights);

  const buildRow = (cells: string[], isHeader: boolean) =>
    new TableRow({
      tableHeader: isHeader,
      cantSplit: true,
      children: cells.map((val, colIdx) => {
        const lines = (val || '–').split('\n');
        return new TableCell({
          width: { size: colWidths[colIdx], type: WidthType.DXA },
          verticalAlign: VerticalAlign.TOP,
          margins: { top: 80, bottom: 80, left: 100, right: 100 },
          borders: {
            top: GRID_BORDER,
            bottom: GRID_BORDER,
            left: GRID_BORDER,
            right: GRID_BORDER,
          },
          children: lines.map(
            (line) =>
              new Paragraph({
                alignment: AlignmentType.LEFT,
                indent: { firstLine: 0 },
                spacing: { line: LINE_1_5, lineRule: LineRuleType.AUTO, before: 0, after: 0 },
                children: [run(line, false)],
              })
          ),
        });
      }),
    });

  const table = new Table({
    style: 'TableGrid',
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    layout: TableLayoutType.FIXED,
    columnWidths: colWidths,
    borders: TABLE_BORDERS,
    rows: [buildRow(headers, true), ...rows.map((r) => buildRow(r, false))],
  });

  return [tableCaption(counters.table, captionTitle), table];
}

async function diagramBlock(
  counters: NumberingCounters,
  diagramId: DrawioDiagramId,
  captionTitle: string,
  pngCache?: PngCache
): Promise<Paragraph[]> {
  counters.fig += 1;
  const figNum = counters.fig;
  try {
    let png = pngCache?.get(diagramId);
    if (!png) {
      png = await renderDiagramPngBytes(diagramId, 1.5);
      pngCache?.set(diagramId, png);
      await yieldToBrowser();
    }
    const targetW = Math.min(MAX_IMG_WIDTH_PX, Math.max(360, Math.round(png.width)));
    const targetH = Math.round((png.height / png.width) * targetW);
    return [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        keepNext: true,
        indent: { firstLine: 0 },
        spacing: { line: LINE_1_5, lineRule: LineRuleType.AUTO, before: 0, after: 0 },
        children: [
          new ImageRun({
            type: 'png',
            data: png.bytes,
            transformation: { width: targetW, height: targetH },
          }),
        ],
      }),
      figureCaption(figNum, captionTitle),
    ];
  } catch {
    return [
      bodyParagraph(`Не удалось сформировать изображение для диаграммы «${captionTitle}».`),
      figureCaption(figNum, captionTitle),
    ];
  }
}

async function buildSectionContent(
  sectionId: SectionId,
  counters: NumberingCounters,
  pngCache?: PngCache
): Promise<(Paragraph | Table)[]> {
  const out: (Paragraph | Table)[] = [];

  switch (sectionId) {
    case 's1':
      out.push(h1('1. Цели и задачи системы'));
      out.push(bodyParagraph(`Цель системы: ${SYSTEM_GOAL.oneSentence}`));
      out.push(bodyParagraph(`Решаемая проблема: ${SYSTEM_GOAL.problem}`));
      out.push(h2('Задачи системы'));
      SYSTEM_GOAL.tasks.forEach((t) => out.push(listItem(t)));
      break;

    case 's2':
      out.push(h1('2. Ключевая функциональность'));
      out.push(
        ...makeTable(
          counters,
          'Ключевая функциональность системы',
          ['Код', 'Роль', 'Функция системы', 'Сценарии'],
          FUNCTIONAL_ITEMS.map((f) => [
            f.id,
            f.actor,
            f.text,
            f.scenarios.map((id) => SCENARIOS.find((s) => s.id === id)?.code ?? id).join(', '),
          ]),
          [10, 18, 54, 18]
        )
      );
      break;

    case 's3':
      out.push(h1('3. Важные концепции предметной области'));
      out.push(
        ...makeTable(
          counters,
          'Словарь ключевых понятий предметной области',
          ['Термин', 'Определение', 'Где используется'],
          DOMAIN_TERMS.map((d) => [d.term, d.meaning + (d.contrast ? ` ${d.contrast}` : ''), d.usedIn]),
          [22, 54, 24]
        )
      );
      break;

    case 's4':
      out.push(h1('4. Границы MVP'));
      out.push(h2('В MVP входит'));
      MVP_IN_LIST.forEach((item) => out.push(listItem(item)));
      out.push(h2('В MVP не входит'));
      out.push(
        ...makeTable(
          counters,
          'Функции и возможности, вынесенные за границы MVP',
          ['Исключение', 'Причина', 'Категория'],
          MVP_OUT_LIST.map((m) => [m.title, m.reason, m.categoryLabel]),
          [32, 46, 22]
        )
      );
      break;

    case 's5':
      out.push(h1('5. Варианты развития'));
      GROWTH_OPTIONS.forEach((g) => {
        out.push(h2(`${g.id}. ${g.condition}`));
        out.push(bodyParagraph(`Изменение в структуре: ${g.structuralChange}`));
        out.push(bodyParagraph(`Что уже готово в архитектуре: ${g.readyInArch}`));
      });
      break;

    case 's6':
      out.push(h1('6. Основные сценарии'));
      out.push(
        bodyParagraph(
          'В каждом шаге указаны функциональные блоки из раздела 8, обеспечивающие его выполнение. По итогам всех сценариев приведена таблица покрытия функций раздела 2.'
        )
      );
      for (const sc of SCENARIOS) {
        out.push(h2(`${sc.code}. ${sc.title}`));
        out.push(bodyParagraph(`Участники: ${sc.actors.join(', ')}.`));
        out.push(bodyParagraph(`Предусловие: ${sc.precondition}`));
        out.push(bodyParagraph(`Результат: ${sc.result}`));
        out.push(
          ...makeTable(
            counters,
            `Шаги сценария ${sc.code} «${sc.title}»`,
            ['Шаг', 'Кто', 'Действие', 'Реакция системы', 'Блоки'],
            sc.steps.map((st) => [
              String(st.num),
              st.actor,
              st.action,
              st.systemResponse,
              (st.bbwTags ?? []).join('; '),
            ]),
            [8, 16, 26, 30, 20]
          )
        );
        if (sc.altNote) {
          out.push(bodyParagraph(`Альтернатива: ${sc.altNote}`));
        }
        const seqId = `fig06_seq_${sc.id}` as DrawioDiagramId;
        out.push(...(await diagramBlock(counters, seqId, `Диаграмма последовательности сценария ${sc.code}`, pngCache)));
      }
      out.push(
        ...makeTable(
          counters,
          'Покрытие ключевой функциональности основными сценариями',
          ['Код', 'Функция из раздела 2', 'Сценарии'],
          FUNCTIONAL_ITEMS.map((f) => [
            f.id,
            f.text,
            f.scenarios.map((sid) => SCENARIOS.find((s) => s.id === sid)?.code ?? sid).join(', '),
          ]),
          [10, 70, 20]
        )
      );
      out.push(
        bodyParagraph(
          'Примечание: в таблице указаны сценарии непосредственного выполнения функции пользователем (например, просмотр отчётов F8 и фиксация выплат F9 выполняются владельцем в С6); сценарии формирования исходных данных (С1–С5) показаны в таблице соответствия модулей BBW (подраздел 8.5).'
        )
      );
      break;

    case 's7':
      out.push(h1('7. Дерево качества'));
      out.push(...(await diagramBlock(counters, 'fig07_quality_tree', 'Дерево атрибутов качества системы автомойки', pngCache)));
      out.push(
        ...makeTable(
          counters,
          'Критерии приёмки и способы проверки атрибутов качества',
          ['Пр.', 'Атрибут качества', 'Владелец нормы', 'Критерий приёмки', 'Как проверить'],
          QUALITY_BRANCHES.map((q) => [
            String(q.priority),
            `${q.name} (${q.isoCategory})`,
            q.normOwner,
            q.metric,
            q.verification,
          ]),
          [7, 21, 18, 27, 27]
        )
      );
      out.push(
        ...makeTable(
          counters,
          'Разрешение конфликтов атрибутов качества',
          ['Конфликт', 'Решение', 'Механизм'],
          QUALITY_CONFLICTS.map((c) => [c.pair, c.decision, c.mechanism]),
          [28, 36, 36]
        )
      );
      break;

    case 's8':
      out.push(h1('8. Структура системы'));
      out.push(
        bodyParagraph(
          'Структура системы автоматизации работы автомойки представлена контекстной диаграммой и двумя уровнями Building Block View (BBW). Выделены пользовательский веб-интерфейс и 6 логических функциональных модулей, объединяющих все 15 функциональных блоков из сценариев раздела 6.'
        )
      );
      out.push(h2('8.1. Контекстная диаграмма'));
      out.push(...(await diagramBlock(counters, 'fig08_1_context', 'Контекстная диаграмма системы автоматизации автомойки', pngCache)));
      out.push(h2('8.2. Модули системы (BBW, уровень 1)'));
      out.push(...(await diagramBlock(counters, 'fig08_2_bbw1', 'Building Block View (уровень 1): веб-интерфейс и 6 модулей', pngCache)));
      out.push(h2('8.3. Декомпозиция модулей (BBW, уровень 2)'));
      out.push(...(await diagramBlock(counters, 'fig08_3_bbw2_client', 'BBW 2 (модуль 1): Клиентское обслуживание', pngCache)));
      out.push(...(await diagramBlock(counters, 'fig08_4_bbw2_planning', 'BBW 2 (модуль 2): Планирование и распределение работ', pngCache)));
      out.push(...(await diagramBlock(counters, 'fig08_5_bbw2_orders', 'BBW 2 (модуль 3): Управление заказами и выполнением', pngCache)));
      out.push(...(await diagramBlock(counters, 'fig08_6_bbw2_materials', 'BBW 2 (модуль 4): Учёт расходных материалов', pngCache)));
      out.push(...(await diagramBlock(counters, 'fig08_7_bbw2_finance', 'BBW 2 (модуль 5): Финансовый учёт', pngCache)));
      out.push(...(await diagramBlock(counters, 'fig08_8_bbw2_reports', 'BBW 2 (модуль 6): Отчётность', pngCache)));
      out.push(h2('8.4. Ответственность и интерфейсы модулей'));
      out.push(
        ...makeTable(
          counters,
          'Ответственность и интерфейсы функциональных модулей',
          ['Модуль / элемент', 'Ответственность', 'Вход и выход'],
          [
            [WEB_UI_MODULE.name, WEB_UI_MODULE.responsibility, `Вход: ${WEB_UI_MODULE.inputData}\nВыход: ${WEB_UI_MODULE.outputData}`],
            ...BBW_BLOCKS.map((b) => [`${b.num}. ${b.name}`, b.responsibility, `Вход: ${b.inputData}\nВыход: ${b.outputData}`]),
          ],
          [26, 38, 36]
        )
      );
      out.push(h2('8.5. Соответствие блоков из раздела 6 модулям'));
      out.push(
        ...makeTable(
          counters,
          'Соответствие функциональных блоков из раздела 6 модулям BBW',
          ['Блок из раздела 6', 'Модуль BBW', 'Сценарии'],
          SCENARIO_BLOCK_MAPPING.map((r) => [r.scenarioTag, r.moduleName, r.scenarios]),
          [42, 38, 20]
        )
      );
      out.push(
        bodyParagraph(
          'В таблице приведены как сценарии вызова блока пользователем (С6 — просмотр отчётов и начислений), так и сценарии, формирующие данные (С1–С5 для начислений, списаний и выручки).'
        )
      );
      out.push(h2('8.6. Принятые архитектурные границы'));
      SECTION8_BOUNDARIES.forEach((b) => out.push(bodyParagraph(`${b.title}. ${b.detail}`)));
      break;

    case 's9':
      out.push(h1('9. Диаграмма развёртывания'));
      out.push(...(await diagramBlock(counters, 'fig09_deployment', 'Диаграмма развёртывания системы автомойки', pngCache)));
      out.push(
        ...makeTable(
          counters,
          'Узлы и компоненты развёртывания',
          ['Узел', 'Компоненты', 'Назначение'],
          DEPLOYMENT_NODES.map((n) => [
            n.name,
            n.artifacts.join('; ') + (n.bbwBlocks.length > 0 ? ` (${n.bbwBlocks.length} модулей BBW)` : ''),
            n.purpose,
          ]),
          [26, 38, 36]
        )
      );
      break;

    case 's10':
      out.push(h1('10. Схема сущностей и ключевых объектов'));
      out.push(
        bodyParagraph(
          'Модель данных включает 16 ключевых сущностей, сгруппированных в 4 пакета. Выбранные клиентом услуги и снимки их параметров на момент онлайн-записи сохраняются в сущности «ПозицияЗаписи» и при приезде переносятся в «ПозицияЗаказа» (С1, шаги 4 и 6). Повторный заказ перемойки («ЗаказНаряд» типа «перемойка») связывается с исходным заказом через внешний ключ «исходныйЗаказId» (связь ЗаказНаряд – ЗаказНаряд), получает из его «ПозицияЗаказа» исходные «ВерсияУслуги» и переносит нормы расхода материалов в позиции перемойки (С3). Поле «заказId» в сущности «ОперацияСклада» является необязательным (NULL для поступлений и инвентаризации). Все услуги одного заказ-наряда выполняются последовательно на одном посту одним мойщиком.'
        )
      );
      out.push(...(await diagramBlock(counters, 'fig10_uml_classes', 'UML-диаграмма классов в пакетах', pngCache)));
      out.push(
        ...makeTable(
          counters,
          'Связи и кратности ключевых сущностей',
          ['Связь', 'Кратность', 'Пояснение'],
          UML_RELATIONS.map((r) => [
            `${UML_ENTITIES.find((e) => e.id === r.from)?.name ?? r.from} – ${UML_ENTITIES.find((e) => e.id === r.to)?.name ?? r.to}`,
            `${r.fromCard} : ${r.toCard}`,
            r.explanation,
          ]),
          [32, 16, 52]
        )
      );
      break;

    case 's11':
      out.push(h1('11. Диаграммы статусов ключевых объектов'));
      out.push(...(await diagramBlock(counters, 'fig11_sm_booking', 'Состояния объекта «Запись»', pngCache)));
      out.push(...(await diagramBlock(counters, 'fig11_sm_order', 'Состояния объекта «Заказ-наряд»', pngCache)));
      out.push(...(await diagramBlock(counters, 'fig11_sm_shift', 'Состояния объекта «Кассовая смена»', pngCache)));
      out.push(
        ...makeTable(
          counters,
          'Проверка соответствия переходов состояний сценариям С1–С6',
          ['Сценарий', 'Объект и переход', 'Событие'],
          STATE_MACHINES.flatMap((sm) =>
            sm.transitions.map((tr) => [
              SCENARIOS.find((s) => s.id === tr.scenario)?.code ?? tr.scenario,
              `${sm.objectName}: ${sm.states.find((s) => s.id === tr.from)?.label} → ${sm.states.find((s) => s.id === tr.to)?.label}`,
              tr.eventText,
            ])
          ),
          [14, 42, 44]
        )
      );
      break;

    case 's12':
      out.push(h1('12. Учёт'));
      out.push(...(await diagramBlock(counters, 'fig12_accounting_materials', 'Схема движения расходных материалов', pngCache)));
      out.push(
        ...makeTable(
          counters,
          'Предметы учёта системы автомойки',
          ['Предмет учёта', 'Что учитывается', 'Для чего'],
          [
            ['Остатки', 'Учётный остаток каждого материала, наличные в открытой смене, сумма к выплате мойщикам.', 'Текущее положение дел на момент проверки.'],
            ['Обороты', 'Поступления, нормативные списания, расход на перемойки, выручка, начисления и выплаты.', 'Сменные итоги (С4) и отчёты владельца (С6).'],
            ['История операций', 'Материал или счёт, вид операции, количество или сумма, дата, сотрудник и основание.', 'Разбор расхождений (С4, С5).'],
          ],
          [22, 46, 32]
        )
      );
      out.push(
        ...makeTable(
          counters,
          'Примеры исправлений закрытой смены через дельта-проводки (неизменяемость истории; для базового MVP достаточно обычной оплаты, закрытия смены и журнала операций)',
          ['Дата факта', 'Дата рег.', 'Период', 'Событие', 'Дельта'],
          DELTA_EXAMPLES.map((d) => [d.factDate, d.regDate, d.period, d.event, d.delta]),
          [16, 16, 18, 34, 16]
        )
      );
      break;

    case 's13':
      out.push(h1('13. Пользовательский интерфейс'));
      out.push(...(await diagramBlock(counters, 'fig13_ui_map', 'Карта экранов пользовательского интерфейса и действия по ролям', pngCache)));
      out.push(
        ...makeTable(
          counters,
          'Состав экранов пользовательского интерфейса',
          ['Экран', 'Роль', 'Цель экрана', 'Основные элементы'],
          WIREFRAME_SCREENS.map((w) => [w.title, w.role, w.goal, w.items.join('; ')]),
          [22, 16, 30, 32]
        )
      );
      break;

    case 's15':
      out.push(h1('15. Технологии разработки'));
      out.push(
        ...makeTable(
          counters,
          'Выбранный стек технологий и связь с атрибутами качества',
          ['Технология', 'Роль в системе', 'Причина выбора', 'Связь'],
          TECH_CHOICES.map((tc) => [tc.technology, tc.role, tc.rationale, tc.checkedBy]),
          [22, 22, 36, 20]
        )
      );
      break;

    case 's16':
      out.push(h1('16. Организация команд'));
      out.push(...(await diagramBlock(counters, 'fig16_teams', 'Организация команд (6 функциональных модулей)', pngCache)));
      out.push(
        ...makeTable(
          counters,
          'Распределение функциональных модулей между командами',
          ['Команда', 'Состав', 'Закреплённые модули', 'Зона ответственности'],
          TEAM_UNITS.map((t) => [
            t.name,
            t.size,
            t.ownedBlocks.map((bid) => BBW_BLOCKS.find((b) => b.id === bid)?.name ?? bid).join('; '),
            t.interaction,
          ]),
          [18, 22, 30, 30]
        )
      );
      out.push(h2('Общие компетенции (совмещаются участниками команд)'));
      out.push(bodyParagraph('Итоговый состав разработки MVP — 4 человека в 2 командах по 2 участника. Указанные ниже компетенции распределяются и совмещаются внутри этих команд.'));
      SHARED_SPECIALISTS.forEach((sp) => out.push(bodyParagraph(`${sp.role}: ${sp.desc}`)));
      out.push(
        ...makeTable(
          counters,
          'Правила взаимодействия команд и организации разработки',
          ['Область взаимодействия', 'Правило'],
          TEAM_PROCESS_ITEMS.map((item) => [item.area, item.rule]),
          [32, 68]
        )
      );
      break;

    case 's17':
      out.push(h1('17. План внедрения'));
      out.push(...(await diagramBlock(counters, 'fig17_roadmap', 'План внедрения и развития системы', pngCache)));
      out.push(
        ...makeTable(
          counters,
          'Этапы внедрения и ожидаемые результаты',
          ['Этап', 'Версия', 'Срок', 'Результат'],
          MILESTONES.map((m) => [m.plateau, m.version, m.timeframe, m.demoResult]),
          [24, 14, 18, 44]
        )
      );
      out.push(
        ...makeTable(
          counters,
          'Инфраструктура, среды и порядок запуска системы',
          ['Область', 'Описание'],
          DEPLOYMENT_ENV_TABLE.map((row) => [row.area, row.description]),
          [28, 72]
        )
      );
      break;
  }

  return out;
}

function createStandardDocument(children: (Paragraph | Table)[]): Document {
  return new Document({
    styles: {
      default: {
        document: {
          run: {
            font: TNR_FONT,
            size: FONT_SIZE_14PT,
            color: BLACK,
            bold: false,
            italics: false,
          },
          paragraph: {
            spacing: { line: LINE_1_5, lineRule: LineRuleType.AUTO, before: 0, after: 0 },
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: {
              width: PAGE_WIDTH,
              height: PAGE_HEIGHT,
            },
            margin: {
              top: MARGIN_TOP,
              right: MARGIN_RIGHT,
              bottom: MARGIN_BOTTOM,
              left: MARGIN_LEFT,
              header: 0,
              footer: 0,
              gutter: 0,
            },
          },
        },
        children,
      },
    ],
  });
}

export async function buildSectionDocxBlob(
  sectionId: SectionId,
  pngCache?: PngCache
): Promise<{ blob: Blob; filename: string }> {
  const sec = SECTIONS.find((s) => s.id === sectionId);
  const counters: NumberingCounters = { fig: 0, table: 0 };
  const children = await buildSectionContent(sectionId, counters, pngCache);
  const doc = createStandardDocument(children);
  const blob = await Packer.toBlob(doc);
  return {
    blob,
    filename: `${sec?.num ?? sectionId}_${sectionId}_AutoMoyka_GorevMA.docx`,
  };
}

export async function buildFullReportDocxBlob(opts?: {
  pngCache?: PngCache;
  onProgress?: (msg: string) => void;
}): Promise<{ blob: Blob; filename: string }> {
  const counters: NumberingCounters = { fig: 0, table: 0 };
  const body: (Paragraph | Table)[] = [];
  const cache = opts?.pngCache ?? new Map();
  const ownedCache = !opts?.pngCache;

  try {
    for (let i = 0; i < SECTIONS.length; i += 1) {
      const sec = SECTIONS[i];
      opts?.onProgress?.(`Сборка полного Word-документа: раздел ${sec.num} (${i + 1}/${SECTIONS.length})…`);
      const content = await buildSectionContent(sec.id, counters, cache);
      body.push(...content);
      await yieldToBrowser();
    }

    opts?.onProgress?.('Сохранение файла AutoMoyka_FSS_Full_GorevMA.docx…');
    await yieldToBrowser();
    const doc = createStandardDocument(body);
    const blob = await Packer.toBlob(doc);
    return {
      blob,
      filename: 'AutoMoyka_FSS_Full_GorevMA.docx',
    };
  } finally {
    if (ownedCache) cache.clear();
  }
}

export async function exportSectionDocx(sectionId: SectionId): Promise<void> {
  const { blob, filename } = await buildSectionDocxBlob(sectionId);
  downloadBlob(blob, filename);
}

export async function exportFullReportDocx(onProgress?: (msg: string) => void): Promise<void> {
  const { blob, filename } = await buildFullReportDocxBlob({ onProgress });
  downloadBlob(blob, filename);
}
