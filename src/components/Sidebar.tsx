import React from 'react';
import {
  Bot,
  Droplets,
  Home,
  IndianRupee,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { NavSection } from '../types';

interface SidebarProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  urgentBadgeCount: number;
}

const NAV_ITEMS: {
  id: NavSection;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Home', sublabel: 'Officer Overview', icon: Home },
  { id: 'needs', label: 'Village Needs', sublabel: 'Water, Roads & Drains', icon: Droplets },
  { id: 'funds', label: 'Govt Funds', sublabel: 'Schemes & Grants', icon: IndianRupee },
  { id: 'ai', label: 'Ask AI', sublabel: 'DRDA Assistant', icon: Bot },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
  urgentBadgeCount,
}) => {
  const navContent = (
    <div className="flex h-full flex-col justify-between bg-white px-3 py-4">
      <div>
        <div className="mb-3 px-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Officer Navigation
          </p>
        </div>

        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const badge = item.id === 'needs' ? urgentBadgeCount : null;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  onCloseMobile();
                }}
                className={`group flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200/80'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
                      isActive
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 group-hover:bg-white group-hover:text-slate-900'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-tight">{item.label}</p>
                    <p
                      className={`text-[11px] ${
                        isActive ? 'text-emerald-700/80' : 'text-slate-400'
                      }`}
                    >
                      {item.sublabel}
                    </p>
                  </div>
                </div>

                {badge !== null && badge > 0 && (
                  <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                    {badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom District Officer Info Card */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3">
        <div className="flex items-center gap-2 text-emerald-700">
          <ShieldCheck className="h-4 w-4 shrink-0" />
          <span className="text-xs font-semibold">DRDA Verified Portal</span>
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
          Kanniyakumari District Rural Development Agency • FY 2026–27
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Rail */}
      <aside className="no-print hidden w-60 shrink-0 border-r border-slate-200 bg-white lg:block">
        <div className="sticky top-[61px] h-[calc(100vh-61px)]">{navContent}</div>
      </aside>

      {/* Mobile Slide-Over */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 flex w-68 flex-col bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <span className="text-sm font-bold text-slate-900">DRDA Menu</span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{navContent}</div>
          </div>
        </div>
      )}
    </>
  );
};
