import React, { useState } from 'react';
import {
  Bell,
  ChevronDown,
  FileDown,
  HeartHandshake,
  MapPin,
  Menu,
  Search,
  Settings,
  SlidersHorizontal,
} from 'lucide-react';
import type { BlockSummary } from '../types';

interface HeaderProps {
  blocks: BlockSummary[];
  selectedBlockId: string;
  onSelectBlock: (id: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenPdfReport: () => void;
  onToggleMobileNav: () => void;
  urgentCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  blocks,
  selectedBlockId,
  onSelectBlock,
  searchQuery,
  onSearchChange,
  onOpenPdfReport,
  onToggleMobileNav,
  urgentCount,
}) => {
  const [showAlerts, setShowAlerts] = useState(false);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
        {/* Left: Brand Identity */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobileNav}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 lg:hidden"
            aria-label="Toggle navigation"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-sm">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg leading-tight">
                Kanniyakumari Village Care
              </h1>
              <p className="text-xs font-medium text-slate-500">
                DRDA Officer Panel • District Hub
              </p>
            </div>
          </div>
        </div>

        {/* Center: Search Bar (Image 2 format) */}
        <div className="order-3 w-full lg:order-2 lg:max-w-md lg:flex-1">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search any village, water need, or govt scheme..."
              className="w-full rounded-full border border-slate-200 bg-slate-50/80 py-2 pl-10 pr-10 text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/15"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-3 rounded-full px-1.5 py-0.5 text-xs font-medium text-slate-500 hover:bg-slate-200"
              >
                Clear
              </button>
            ) : (
              <SlidersHorizontal className="pointer-events-none absolute right-3.5 h-4 w-4 text-slate-400" />
            )}
          </div>
        </div>

        {/* Right: Block Selector, Save PDF Report & Officer Profile */}
        <div className="order-2 flex items-center gap-2.5 lg:order-3">
          {/* Block Selector (Image 1 requirement, Image 2 styling) */}
          <div className="relative flex items-center">
            <MapPin className="pointer-events-none absolute left-3 h-4 w-4 text-emerald-600" />
            <select
              aria-label="Select Block"
              value={selectedBlockId}
              onChange={(e) => onSelectBlock(e.target.value)}
              className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-8 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-slate-300 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/15 sm:text-sm"
            >
              {blocks.map((block) => (
                <option key={block.id} value={block.id}>
                  Select Block: {block.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 h-4 w-4 text-slate-400" />
          </div>

          {/* Save PDF Report Button */}
          <button
            type="button"
            onClick={onOpenPdfReport}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700 active:scale-[0.99] sm:text-sm"
          >
            <FileDown className="h-4 w-4" />
            <span className="hidden sm:inline">Save PDF Report</span>
            <span className="sm:hidden">PDF</span>
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowAlerts((prev) => !prev)}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {urgentCount > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
              )}
            </button>

            {showAlerts && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-3 shadow-lg z-50">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900">
                    Live District Alerts
                  </span>
                  <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-600">
                    {urgentCount} Urgent
                  </span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="rounded-lg bg-rose-50/70 p-2 text-slate-700">
                    <p className="font-semibold text-rose-800">Agastheeswaram Water Leak</p>
                    <p className="text-slate-600">Ward 3-5 pressure drop reported 18m ago.</p>
                  </div>
                  <div className="rounded-lg bg-amber-50/70 p-2 text-slate-700">
                    <p className="font-semibold text-amber-800">Suchindram Road Delay</p>
                    <p className="text-slate-600">Bitumen dispatch pending clearance.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 xl:inline-flex"
            aria-label="Settings"
          >
            <Settings className="h-4 w-4" />
          </button>

          {/* Officer Profile (Image 2 format) */}
          <div className="hidden items-center gap-2.5 border-l border-slate-200 pl-3 md:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-white ring-2 ring-emerald-100">
              DO
            </div>
            <div className="leading-tight">
              <p className="text-xs font-semibold text-slate-900">
                DRDA Officer
              </p>
              <p className="flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Online
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
