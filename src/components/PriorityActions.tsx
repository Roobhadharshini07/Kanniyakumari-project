import React from 'react';
import {
  ArrowUpDown,
  CheckCircle2,
  Droplets,
  Route,
  Star,
  Sun,
  Waves,
  Wrench,
} from 'lucide-react';
import type { PriorityAction } from '../types';

interface PriorityActionsProps {
  actions: PriorityAction[];
  onFixNow: (action: PriorityAction) => void;
  onViewAllNeeds: () => void;
}

const CATEGORY_ICON_MAP = {
  water: { icon: Droplets, style: 'bg-sky-50 text-sky-600 ring-sky-100' },
  roads: { icon: Route, style: 'bg-orange-50 text-orange-600 ring-orange-100' },
  drains: { icon: Waves, style: 'bg-violet-50 text-violet-600 ring-violet-100' },
  solar: { icon: Sun, style: 'bg-amber-50 text-amber-600 ring-amber-100' },
};

const STATUS_BADGE_MAP: Record<string, string> = {
  Urgent: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/70',
  Delayed: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200/70',
  'Needs Care': 'bg-orange-50 text-orange-700 ring-1 ring-orange-200/70',
  'In Progress': 'bg-sky-50 text-sky-700 ring-1 ring-sky-200/70',
  Resolved: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70',
  Good: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70',
};

export const PriorityActions: React.FC<PriorityActionsProps> = ({
  actions,
  onFixNow,
  onViewAllNeeds,
}) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <h2 className="text-sm font-bold text-slate-900 sm:text-base">
            Today's Priority Actions
          </h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
            {actions.length} Active
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <ArrowUpDown className="h-3.5 w-3.5" />
            Most Urgent
          </span>
          <button
            type="button"
            onClick={onViewAllNeeds}
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
          >
            See all
          </button>
        </div>
      </div>

      {actions.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 py-8 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No priority actions match the current filter
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try switching blocks or clearing the category filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {actions.map((action) => {
            const cat = CATEGORY_ICON_MAP[action.category];
            const CatIcon = cat.icon;
            const isResolved = action.status === 'Resolved';

            return (
              <div
                key={action.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-3.5 transition hover:border-slate-300 hover:shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${cat.style}`}
                  >
                    <CatIcon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                        {action.title}
                      </h3>
                    </div>

                    <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                      {action.description}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px]">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-semibold ${
                          STATUS_BADGE_MAP[action.status] ??
                          'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {action.status}
                      </span>

                      <span className="inline-flex items-center gap-0.5 rounded-md bg-amber-50 px-1.5 py-0.5 font-semibold text-amber-700">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {action.impactScore.toFixed(1)}
                      </span>

                      <span className="font-medium text-slate-500">
                        • {action.gapPercent}% Gap • Needs ₹{action.estimatedCostLakhs}L
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                  <span className="truncate text-[11px] font-medium text-slate-500">
                    {action.scheme} • {action.updatedAt}
                  </span>

                  <button
                    type="button"
                    onClick={() => onFixNow(action)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      isResolved
                        ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                        : 'bg-emerald-600 text-white shadow-xs hover:bg-emerald-700'
                    }`}
                  >
                    {isResolved ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Dispatched
                      </>
                    ) : (
                      <>
                        <Wrench className="h-3.5 w-3.5" />
                        Fix Now
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
