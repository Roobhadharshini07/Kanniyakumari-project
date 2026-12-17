import React from 'react';
import { ArrowUpRight, Droplets, Route, Waves } from 'lucide-react';
import type { BlockSummary, NeedCategory } from '../types';

interface TopNeedsCardProps {
  block: BlockSummary;
  activeCategory: NeedCategory;
  onSelectCategory: (cat: NeedCategory) => void;
}

export const TopNeedsCard: React.FC<TopNeedsCardProps> = ({
  block,
  activeCategory,
  onSelectCategory,
}) => {
  const maxVal = Math.max(
    block.topNeeds.water,
    block.topNeeds.roads,
    block.topNeeds.drains,
    1
  );

  const items: {
    id: 'water' | 'roads' | 'drains';
    label: string;
    count: number;
    barColor: string;
    trackColor: string;
    iconBg: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'water',
      label: 'Water',
      count: block.topNeeds.water,
      barColor: 'bg-sky-500',
      trackColor: 'bg-sky-50',
      iconBg: 'bg-sky-50 text-sky-600',
      icon: Droplets,
    },
    {
      id: 'roads',
      label: 'Roads',
      count: block.topNeeds.roads,
      barColor: 'bg-orange-500',
      trackColor: 'bg-orange-50',
      iconBg: 'bg-orange-50 text-orange-600',
      icon: Route,
    },
    {
      id: 'drains',
      label: 'Drains',
      count: block.topNeeds.drains,
      barColor: 'bg-violet-500',
      trackColor: 'bg-violet-50',
      iconBg: 'bg-violet-50 text-violet-600',
      icon: Waves,
    },
  ];

  return (
    <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Top Needs: Water, Roads, Drains
            </h2>
            <p className="mt-0.5 text-[11px] font-medium text-slate-500">
              Villages reporting infrastructure gaps in {block.name}
            </p>
          </div>
          {activeCategory !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-200"
            >
              Reset Filter
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {items.map((item) => {
            const Icon = item.icon;
            const widthPct = Math.round((item.count / (maxVal * 1.12)) * 100);
            const isSelected = activeCategory === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onSelectCategory(isSelected ? 'all' : item.id)
                }
                className={`w-full rounded-xl border p-2.5 text-left transition ${
                  isSelected
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-transparent hover:border-slate-200 hover:bg-slate-50/70'
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg ${item.iconBg}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold text-slate-800">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">
                    {item.count} Villages
                  </span>
                </div>

                <div
                  className={`h-3 w-full overflow-hidden rounded-full ${item.trackColor}`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${item.barColor}`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Scheme Snapshot (Image 2 touch) */}
      <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/80 p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-700">
            Active Scheme Coverage
          </span>
          <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-700">
            JJM 90% Funded
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-[90%] rounded-full bg-emerald-600" />
        </div>
      </div>
    </section>
  );
};
