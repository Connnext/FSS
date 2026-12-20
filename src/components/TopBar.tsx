import { GitCompareArrows, Menu } from 'lucide-react';
import type { NavGroupId } from '../types/fss';

const NAV_GROUPS: { id: NavGroupId; label: string }[] = [
  { id: 'overview', label: 'Обзор' },
  { id: 'scenarios', label: 'Сценарии' },
  { id: 'architecture', label: 'Архитектура' },
  { id: 'data', label: 'Данные и учёт' },
  { id: 'delivery', label: 'Внедрение' },
];

interface TopBarProps {
  activeGroup: NavGroupId;
  onSelectGroup: (group: NavGroupId) => void;
  onOpenTraceability: () => void;
  onToggleMobileMenu: () => void;
}

export function TopBar({
  activeGroup,
  onSelectGroup,
  onOpenTraceability,
  onToggleMobileMenu,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-14 w-full border-b border-[#E4E2DC] bg-[#F7F6F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Открыть оглавление разделов"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E4E2DC] bg-white text-[#1A1916] hover:bg-[#EEEDE7] lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onSelectGroup('overview')}
            className="whitespace-nowrap shrink-0 font-display text-[17px] font-bold tracking-tight text-[#1A1916]"
          >
            Автомойка FSS
          </button>
        </div>

        <nav
          aria-label="Основные группы разделов"
          className="hidden shrink-0 items-center gap-1 md:flex"
        >
          {NAV_GROUPS.map((group) => {
            const isActive = activeGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => onSelectGroup(group.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1A1916] text-[#F7F6F2]'
                    : 'text-[#55534D] hover:bg-[#EEEDE7] hover:text-[#1A1916]'
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onOpenTraceability}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#0369A1] bg-[#0369A1] px-3.5 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#075985]"
        >
          <GitCompareArrows className="h-3.5 w-3.5" />
          <span>Проверить связи</span>
        </button>
      </div>
    </header>
  );
}
