import React, { useState } from 'react';
import {
  CheckCircle2,
  Droplets,
  Route,
  Star,
  Sun,
  Users,
  Waves,
} from 'lucide-react';
import type { NeedCategory, VillageNeedRecord } from '../types';

interface VillageNeedsViewProps {
  needs: VillageNeedRecord[];
  activeCategory: NeedCategory;
  onSelectCategory: (cat: NeedCategory) => void;
  onApplyFund: (id: string) => void;
}

const ICON_MAP = {
  water: { icon: Droplets, style: 'bg-sky-50 text-sky-600' },
  roads: { icon: Route, style: 'bg-orange-50 text-orange-600' },
  drains: { icon: Waves, style: 'bg-violet-50 text-violet-600' },
  solar: { icon: Sun, style: 'bg-amber-50 text-amber-600' },
};

export const VillageNeedsView: React.FC<VillageNeedsViewProps> = ({
  needs,
  activeCategory,
  onSelectCategory,
  onApplyFund,
}) => {
  const [selectedVillage, setSelectedVillage] = useState<VillageNeedRecord | null>(
    null
  );

  const filtered = needs.filter((n) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'urgent') return n.status === 'Urgent';
    return n.category === activeCategory;
  });

  const featured = filtered[0] ?? needs[0];

  return (
    <div className="space-y-5">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'all', label: 'All Villages' },
            { id: 'water', label: 'Water Needs' },
            { id: 'roads', label: 'Roads' },
            { id: 'drains', label: 'Drainage' },
            { id: 'solar', label: 'Solar Lights' },
            { id: 'urgent', label: 'Urgent Only' },
          ] as { id: NeedCategory; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectCategory(tab.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              activeCategory === tab.id
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Featured Village Priority (Image 2 right-panel card style) */}
      {featured && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Featured Village Priority
            </h2>
            <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700">
              High Impact Priority
            </span>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {featured.panchayat}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                {featured.issueSummary} • {featured.block} Block
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 font-semibold text-amber-700">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {featured.impactScore.toFixed(1)}
                </span>
                <span className="rounded-md bg-rose-50 px-2 py-0.5 font-semibold text-rose-700">
                  {featured.status} • High Impact
                </span>
                <span className="font-medium text-slate-600">
                  • {featured.gapPercent}% Gap • Needs ₹{featured.fundsNeededLakhs}L
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedVillage(featured)}
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-emerald-700"
                >
                  Open Village
                </button>
                <button
                  type="button"
                  onClick={() => onApplyFund(featured.id)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {featured.fundStatus}
                </button>
              </div>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 ring-1 ring-sky-100">
              <Droplets className="h-8 w-8" />
            </div>
          </div>
        </section>
      )}

      {/* Active Infrastructure Needs List */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">
            Active Infrastructure Needs ({filtered.length})
          </h2>
          <span className="text-xs font-medium text-slate-500">
            Sorted by Urgency & Impact
          </span>
        </div>

        <div className="space-y-3">
          {filtered.map((item) => {
            const cat = ICON_MAP[item.category];
            const Icon = cat.icon;
            const isSanctioned = item.fundStatus === 'Sanctioned';

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-3.5 transition hover:border-slate-300 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${cat.style}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">
                        {item.panchayat}
                      </h3>
                      <span className="text-[11px] font-medium text-slate-400">
                        ({item.block} Block)
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600">
                      {item.issueSummary}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-0.5 rounded bg-amber-50 px-1.5 py-0.5 font-semibold text-amber-700">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {item.impactScore.toFixed(1)}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 font-semibold ${
                          item.status === 'Urgent'
                            ? 'bg-rose-50 text-rose-700'
                            : item.status === 'Needs Care'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-emerald-50 text-emerald-700'
                        }`}
                      >
                        {item.status} • {item.gapPercent}% Gap
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Users className="h-3 w-3" />
                        {item.residentsAffected.toLocaleString()} residents •{' '}
                        {item.recommendedScheme}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => setSelectedVillage(item)}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    disabled={isSanctioned}
                    onClick={() => onApplyFund(item.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      isSanctioned
                        ? 'bg-emerald-50 text-emerald-700'
                        : item.fundStatus === 'Funding Review'
                          ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          : 'bg-emerald-600 text-white shadow-xs hover:bg-emerald-700'
                    }`}
                  >
                    {isSanctioned && <CheckCircle2 className="h-3.5 w-3.5" />}
                    {item.fundStatus}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Village Detail Drawer/Modal */}
      {selectedVillage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">
              {selectedVillage.panchayat}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {selectedVillage.block} Block • {selectedVillage.recommendedScheme}
            </p>
            <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3.5 text-xs text-slate-700">
              <p>
                <span className="font-semibold">Need:</span>{' '}
                {selectedVillage.issueSummary}
              </p>
              <p>
                <span className="font-semibold">Gap Severity:</span>{' '}
                {selectedVillage.gapPercent}% ({selectedVillage.status})
              </p>
              <p>
                <span className="font-semibold">Estimated Requirement:</span> ₹
                {selectedVillage.fundsNeededLakhs} Lakhs
              </p>
              <p>
                <span className="font-semibold">Beneficiaries:</span>{' '}
                {selectedVillage.residentsAffected.toLocaleString()} citizens
              </p>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelectedVillage(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onApplyFund(selectedVillage.id);
                  setSelectedVillage(null);
                }}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                Sanction Fund
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
