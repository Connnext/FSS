import { useState } from 'react';
import { Archive, Download, FileCode2, FileText, Image as ImageIcon, Loader2, X } from 'lucide-react';
import { SECTIONS } from '../data/fssData';
import type { SectionId } from '../types/fss';
import { DIAGRAM_CATALOG, downloadDrawioDiagram } from '../utils/drawioExport';
import { renderDiagramPngBytes } from '../utils/canvasDiagramRenderer';
import { downloadBlob } from '../utils/diagramExport';
import { exportFullReportDocx, exportSectionDocx } from '../utils/docxExport';
import { exportFullZipBundle } from '../utils/zipExport';

interface ExportDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function ExportDrawer({ open, onClose }: ExportDrawerProps) {
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  if (!open) return null;

  const runTask = async (key: string, fn: () => Promise<void>, doneText: string) => {
    setBusyKey(key);
    setStatusMsg(null);
    try {
      await fn();
      setStatusMsg(doneText);
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Ошибка при экспорте файла.');
    } finally {
      setBusyKey(null);
    }
  };

  const handleDownloadPng = async (id: (typeof DIAGRAM_CATALOG)[number]['id'], filename: string) => {
    await runTask(
      `png_${id}`,
      async () => {
        const { bytes } = await renderDiagramPngBytes(id, 1.5);
        downloadBlob(
          new Blob([bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer], { type: 'image/png' }),
          filename.replace(/\.drawio$/i, '.png')
        );
      },
      `Сохранено изображение ${filename.replace(/\.drawio$/i, '.png')}`
    );
  };

  const groupedDiagrams = DIAGRAM_CATALOG.reduce<Record<string, typeof DIAGRAM_CATALOG>>((acc, item) => {
    if (!acc[item.sectionId]) acc[item.sectionId] = [];
    acc[item.sectionId].push(item);
    return acc;
  }, {});

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#1A1916]/35 backdrop-blur-[1px]">
      <div
        className="flex h-full w-full max-w-2xl flex-col border-l border-[#E4E2DC] bg-[#F7F6F2] shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-label="Экспорт в Word и draw.io"
      >
        <div className="flex items-center justify-between border-b border-[#E4E2DC] bg-white px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1A1916]">
              Экспорт: Word (.docx), draw.io, PNG и ZIP
            </h2>
            <p className="text-[12px] text-[#66645D]">
              Times New Roman, 14 pt, А4, поля 3/1,5/2/2 см, Table Grid без заливок, без титульного листа и колонтитулов
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть панель экспорта"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E4E2DC] bg-white text-[#1A1916] hover:bg-[#EEEDE7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {statusMsg && (
            <div className="flex items-center gap-2 rounded-md border border-[#4BA3B5] bg-[#F3F9FB] px-3.5 py-2 text-[12.5px] text-[#1A1916]">
              {busyKey && <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[#2F7D8F]" />}
              <span>{statusMsg}</span>
            </div>
          )}

          {/* Full ZIP Kit */}
          <div className="rounded-lg border border-[#2F7D8F] bg-[#F3F9FB] p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-[#2F7D8F]">
                  Рекомендуемый комплект
                </div>
                <h3 className="font-display text-[16px] font-bold text-[#1A1916]">
                  AutoMoyka_FSS_Kit_GorevMA.zip
                </h3>
                <p className="mt-1 text-[12.5px] text-[#334155]">
                  Внутри: полный .docx, отдельные .docx по всем разделам, 24 редактируемые схемы .drawio и 24 изображения PNG из одного источника.
                </p>
              </div>
              <button
                type="button"
                disabled={busyKey !== null}
                onClick={() =>
                  runTask(
                    'full_zip',
                    () => exportFullZipBundle((msg) => setStatusMsg(msg)),
                    'Скачан полный комплект AutoMoyka_FSS_Kit_GorevMA.zip'
                  )
                }
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#2F7D8F] bg-[#2F7D8F] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#256675] disabled:opacity-60"
              >
                {busyKey === 'full_zip' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Archive className="h-4 w-4" />
                )}
                <span>Скачать комплект (.zip)</span>
              </button>
            </div>
          </div>

          {/* Full report docx */}
          <div className="rounded-lg border border-[#E4E2DC] bg-white p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-[#2F7D8F]">
                  Полный отчёт FSS (ГОСТ)
                </div>
                <h3 className="font-display text-[16px] font-bold text-[#1A1916]">
                  AutoMoyka_FSS_Full_GorevMA.docx
                </h3>
                <p className="mt-1 text-[12.5px] text-[#4C4A45]">
                  Разделы 1–13 и 15–17, таблицы фиксированной ширины (9355 twips, повтор шапки, без объединений и заливок) и все 24 диаграммы со сквозной нумерацией.
                </p>
              </div>
              <button
                type="button"
                disabled={busyKey !== null}
                onClick={() =>
                  runTask(
                    'full_docx',
                    () => exportFullReportDocx((msg) => setStatusMsg(msg)),
                    'Скачан полный отчёт AutoMoyka_FSS_Full_GorevMA.docx'
                  )
                }
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#4BA3B5] bg-white px-4 py-2 text-[13px] font-medium text-[#1A1916] transition-colors hover:bg-[#F3F9FB] disabled:opacity-60"
              >
                {busyKey === 'full_docx' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Download className="h-4 w-4 text-[#2F7D8F]" />
                )}
                <span>Скачать весь .docx</span>
              </button>
            </div>
          </div>

          {/* Individual section docx */}
          <div className="rounded-lg border border-[#E4E2DC] bg-white">
            <div className="border-b border-[#E4E2DC] bg-[#FAF9F5] px-4 py-2.5 text-[12.5px] font-semibold text-[#1A1916]">
              Скачать отдельные разделы в Word (.docx)
            </div>
            <div className="grid divide-y divide-[#F0EFEA] sm:grid-cols-2 sm:divide-y-0">
              {SECTIONS.map((sec) => {
                const key = `sec_${sec.id}`;
                return (
                  <div
                    key={sec.id}
                    className="flex items-center justify-between gap-2 border-b border-[#F0EFEA] px-4 py-2.5"
                  >
                    <div className="min-w-0 truncate text-[12.5px] text-[#2F2E2A]">
                      <span className="mr-1.5 font-mono text-[11px] text-[#0369A1]">{sec.num}.</span>
                      {sec.shortTitle}
                    </div>
                    <button
                      type="button"
                      disabled={busyKey === key}
                      onClick={() =>
                        runTask(
                          key,
                          () => exportSectionDocx(sec.id as SectionId),
                          `Скачан раздел ${sec.num} (${sec.shortTitle}) в формате .docx`
                        )
                      }
                      className="inline-flex shrink-0 items-center gap-1 rounded border border-[#E4E2DC] bg-white px-2 py-1 text-[11.5px] font-medium text-[#1A1916] hover:bg-[#EEEDE7] disabled:opacity-60"
                    >
                      {busyKey === key ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        <FileText className="h-3 w-3 text-[#0369A1]" />
                      )}
                      <span>.docx</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* All 24 draw.io + PNG files */}
          <div className="rounded-lg border border-[#E4E2DC] bg-white">
            <div className="border-b border-[#E4E2DC] bg-[#FAF9F5] px-4 py-2.5">
              <div className="text-[12.5px] font-semibold text-[#1A1916]">
                Редактируемые схемы (.drawio) и изображения (PNG 2x)
              </div>
              <p className="text-[11.5px] text-[#66645D]">
                Файлы .drawio открываются напрямую на diagrams.net и в десктопном draw.io.
              </p>
            </div>
            <div className="divide-y divide-[#E4E2DC]">
              {Object.entries(groupedDiagrams).map(([secId, items]) => {
                const sec = SECTIONS.find((s) => s.id === secId);
                return (
                  <div key={secId} className="p-4">
                    <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#66645D]">
                      Раздел {sec?.num} · {sec?.title}
                    </div>
                    <ul className="space-y-1.5">
                      {items.map((item) => (
                        <li
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#F0EFEA] bg-[#FAF9F5] px-3 py-2"
                        >
                          <div className="min-w-0 text-[12.5px] text-[#1A1916]">
                            <span className="mr-2 font-mono text-[11px] text-[#0369A1]">
                              {item.figLabel}
                            </span>
                            <span>{item.title}</span>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                downloadDrawioDiagram(item.id);
                                setStatusMsg(`Скачан файл ${item.filename}`);
                              }}
                              className="inline-flex items-center gap-1 rounded border border-[#E4E2DC] bg-white px-2.5 py-1 text-[11.5px] font-medium text-[#1A1916] hover:border-[#0369A1] hover:text-[#0369A1]"
                            >
                              <FileCode2 className="h-3.5 w-3.5" />
                              <span>.drawio</span>
                            </button>
                            <button
                              type="button"
                              disabled={busyKey === `png_${item.id}`}
                              onClick={() => handleDownloadPng(item.id, item.filename)}
                              className="inline-flex items-center gap-1 rounded border border-[#E4E2DC] bg-white px-2 py-1 text-[11.5px] font-medium text-[#4C4A45] hover:bg-[#EEEDE7] disabled:opacity-60"
                            >
                              {busyKey === `png_${item.id}` ? (
                                <Loader2 className="h-3 w-3 animate-spin" />
                              ) : (
                                <ImageIcon className="h-3 w-3" />
                              )}
                              <span>PNG</span>
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
