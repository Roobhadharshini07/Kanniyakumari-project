import React from 'react';
import { AlertTriangle, Clock3, Home, IndianRupee } from 'lucide-react';
import type { BlockSummary } from '../types';

interface KpiCardsProps {
  block: BlockSummary;
  onCardClick?: (filter: 'all' | 'urgent' | 'needs' | 'funds') => void;
}

export const KpiCards: React.FC<KpiCardsProps> = ({ block, onCardClick }) => {
  const cards = [
    {
      id: 'villages',
      title: `${block.totalVillages} Villages`,
      subtitle: 'Total Villages',
      badge: block.name === 'All Blocks (District)' ? '9 Blocks' : `${block.name} Block`,
      icon: Home,
      iconBg: 'bg-sky-50 text-sky-600 ring-sky-100',
      badgeStyle: 'bg-sky-50 text-sky-700',
      borderAccent: 'hover:border-sky-300',
      action: 'all' as const,
    },
    {
      id: 'urgent',
      title: `${block.urgentVillages} Urgent Villages`,
      subtitle: 'Needs Immediate Care',
      badge: 'High Priority',
      icon: AlertTriangle,
      iconBg: 'bg-rose-50 text-rose-600 ring-rose-100',
      badgeStyle: 'bg-rose-50 text-rose-700',
      borderAccent: 'hover:border-rose-300',
      action: 'urgent' as const,
    },
    {
      id: 'delayed',
      title: `${block.delayedWorks} Delayed Works`,
      subtitle: 'Delayed Projects',
      badge: 'Action Needed',
      icon: Clock3,
      iconBg: 'bg-amber-50 text-amber-600 ring-amber-100',
      badgeStyle: 'bg-amber-50 text-amber-700',
      borderAccent: 'hover:border-amber-300',
      action: 'needs' as const,
    },
    {
      id: 'funds',
      title: `${block.fundsReadyCr.toFixed(1)} Cr Funds Ready`,
      subtitle: 'Funds Available',
      badge: 'Sanctioned',
      icon: IndianRupee,
      iconBg: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
      badgeStyle: 'bg-emerald-50 text-emerald-700',
      borderAccent: 'hover:border-emerald-300',
      action: 'funds' as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <button
            key={card.id}
            type="button"
            onClick={() => onCardClick?.(card.action)}
            className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-xs transition duration-150 ${card.borderAccent} hover:shadow-sm`}
          >
            <div className="flex items-start justify-between gap-2">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${card.iconBg}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${card.badgeStyle}`}
              >
                {card.badge}
              </span>
            </div>

            <div className="mt-3.5">
              <p className="text-xl font-bold tracking-tight text-slate-900">
                {card.title}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                {card.subtitle}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};
