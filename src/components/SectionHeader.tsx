import { useState } from 'react';
import { AlertCircle, Check, CheckCircle2, ChevronDown, ChevronUp, FileText, Info, Loader2 } from 'lucide-react';
import type { SectionMeta } from '../types/fss';
import { exportSectionDocx } from '../utils/docxExport';

interface SectionHeaderProps {
  section: SectionMeta;
  subtitle?: string;
}

export function SectionHeader({ section, subtitle }: SectionHeaderProps) {
  const [showChecks, setShowChecks] = useState(false);
  const [showReview, setShowReview] = useState(Boolean(section.reviewNotes?.some((n) => n.severity === 'fix')));
  const [exportingDocx, setExportingDocx] = useState(false);

  const fixCount = section.reviewNotes?.filter((n) => n.severity === 'fix').length ?? 0;

  const handleDocx = async () => {
    setExportingDocx(true);
    try {
      await exportSectionDocx(section.id);
    } finally {
      setExportingDocx(false);
    }
  };

  return (
    <header className="mb-7 border-b border-[#E4E2DC] pb-5">
      <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium uppercase tracking-wider text-[#66645D]">
        <span className="font-mono tabular-nums text-[#0369A1]">Раздел {section.num}</span>
        <span aria-hidden="true">·</span>
        <span>Основа: {section.lecture}</span>
        <span aria-hidden="true">·</span>
        <span>
          {section.sourceAuthor === 'GorevMA'
            ? 'По вашим наработкам (GorevMA)'
            : 'Новый раздел (стиль Polukhina)'}
        </span>
      </div>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-3xl">
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#1A1916] sm:text-[30px] sm:leading-tight">
            {section.title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-[14.5px] leading-relaxed text-[#4C4A45]">{subtitle}</p>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            disabled={exportingDocx}
            onClick={handleDocx}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E4E2DC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#0369A1] hover:border-[#0369A1] hover:bg-[#F0F9FF] disabled:opacity-60"
          >
            {exportingDocx ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <FileText className="h-3.5 w-3.5" />
            )}
            <span>Word (.docx)</span>
          </button>

          {section.reviewNotes && section.reviewNotes.length > 0 && (
            <button
              type="button"
              onClick={() => setShowReview((prev) => !prev)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E4E2DC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#1A1916] hover:bg-[#EEEDE7]"
            >
              <span>
                Разбор черновика{fixCount > 0 ? ` (${fixCount} правок)` : ''}
              </span>
              {showReview ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowChecks((prev) => !prev)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E4E2DC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#3D3B36] hover:bg-[#EEEDE7]"
          >
            <span>Готово, если… ({section.rubricChecks.length})</span>
            {showChecks ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {showReview && section.reviewNotes && (
        <div className="mt-4 rounded-lg border border-[#E4E2DC] bg-[#FAF9F5] p-4">
          <div className="mb-2.5 text-[11.5px] font-semibold uppercase tracking-wide text-[#55534D]">
            Замечания и улучшения к вашему исходному PDF
          </div>
          <ul className="space-y-2">
            {section.reviewNotes.map((note) => {
              const Icon =
                note.severity === 'ok'
                  ? CheckCircle2
                  : note.severity === 'fix'
                    ? AlertCircle
                    : Info;
              const iconColor =
                note.severity === 'ok'
                  ? 'text-[#15803D]'
                  : note.severity === 'fix'
                    ? 'text-[#BE123C]'
                    : 'text-[#0369A1]';
              return (
                <li key={note.title} className="flex items-start gap-2.5 text-[13px]">
                  <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
                  <div>
                    <span className="font-semibold text-[#1A1916]">{note.title}.</span>{' '}
                    <span className="text-[#4C4A45]">{note.detail}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {showChecks && (
        <div className="mt-3 rounded-lg border border-[#E4E2DC] bg-white p-4">
          <div className="mb-2 text-[11.5px] font-semibold uppercase tracking-wide text-[#66645D]">
            Чек-лист самопроверки по заданию
          </div>
          <ul className="grid gap-2 sm:grid-cols-2">
            {section.rubricChecks.map((check) => (
              <li key={check} className="flex items-start gap-2 text-[13px] text-[#2F2E2A]">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0369A1]" />
                <span>{check}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
