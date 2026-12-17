import React from 'react';
import { ArrowUpRight, CheckCircle2, IndianRupee, Landmark } from 'lucide-react';
import type { GovtScheme } from '../types';

interface GovtFundsViewProps {
  schemes: GovtScheme[];
  onReleaseTranche: (id: string) => void;
}

export const GovtFundsView: React.FC<GovtFundsViewProps> = ({
  schemes,
  onReleaseTranche,
}) => {
  const totalAllocated = schemes.reduce((acc, s) => acc + s.totalAllocatedCr, 0);
  const totalUtilized = schemes.reduce((acc, s) => acc + s.utilizedCr, 0);

  return (
    <div className="space-y-5">
      {/* Top Funds Overview Banner */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Total District Allocation</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            ₹{totalAllocated.toFixed(1)} Cr
          </p>
          <p className="mt-1 text-[11px] font-semibold text-emerald-700">
            FY 2026–27 Central & State Grants
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Utilized / Committed</p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">
            ₹{totalUtilized.toFixed(2)} Cr
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            {Math.round((totalUtilized / totalAllocated) * 100)}% disbursement rate
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="text-xs font-medium text-slate-500">Balance Ready for Release</p>
          <p className="mt-1 text-2xl font-bold text-sky-700">
            ₹{(totalAllocated - totalUtilized).toFixed(2)} Cr
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            Available for urgent panchayat approvals
          </p>
        </div>
      </div>

      {/* Scheme Cards (Image 2 "Government Schemes & Funds" format) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Landmark className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Government Schemes & Funds
              </h2>
              <p className="text-xs text-slate-500">
                Track allocations and release next grant tranches
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {schemes.map((scheme) => {
            const available = scheme.totalAllocatedCr - scheme.utilizedCr;
            const fullyFunded = scheme.fundedPercent >= 100;

            return (
              <div
                key={scheme.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 p-4 transition hover:border-emerald-200 hover:shadow-xs"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600">
                        {scheme.shortCode} • {scheme.category}
                      </span>
                      <h3 className="mt-1.5 text-sm font-bold text-slate-900">
                        {scheme.name}
                      </h3>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {scheme.statusLabel}
                    </span>
                  </div>

                  <div className="mt-3">
                    <div className="mb-1.5 flex justify-between text-xs text-slate-600">
                      <span>Utilized: ₹{scheme.utilizedCr.toFixed(2)} Cr</span>
                      <span>Total: ₹{scheme.totalAllocatedCr.toFixed(1)} Cr</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                        style={{ width: `${scheme.fundedPercent}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <div className="text-slate-500">
                    <span>{scheme.activeProjects} Active Works</span>
                    <span className="mx-1.5">•</span>
                    <span className="font-semibold text-slate-700">
                      ₹{available.toFixed(2)} Cr Free
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={fullyFunded}
                    onClick={() => onReleaseTranche(scheme.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      fullyFunded
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700'
                    }`}
                  >
                    {fullyFunded ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        100% Released
                      </>
                    ) : (
                      <>
                        <IndianRupee className="h-3.5 w-3.5" />
                        Release Tranche
                        <ArrowUpRight className="h-3 w-3" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
