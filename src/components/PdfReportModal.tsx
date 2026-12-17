import React from 'react';
import { FileDown, Printer, X } from 'lucide-react';
import type { BlockSummary, PriorityAction } from '../types';

interface PdfReportModalProps {
  open: boolean;
  onClose: () => void;
  block: BlockSummary;
  actions: PriorityAction[];
}

export const PdfReportModal: React.FC<PdfReportModalProps> = ({
  open,
  onClose,
  block,
  actions,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="no-print flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <FileDown className="h-5 w-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">
              DRDA Block Summary Report — {block.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6 text-slate-800">
          <div className="flex items-start justify-between border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                District Rural Development Agency (DRDA)
              </p>
              <h4 className="mt-1 text-xl font-bold text-slate-900">
                Kanniyakumari Village Care Report
              </h4>
              <p className="text-xs text-slate-500">
                Block: {block.name} • Generated: {new Date().toLocaleDateString('en-IN')}
              </p>
            </div>
            <span className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
              Official Officer Brief
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-[11px] text-slate-500">Total Villages</p>
              <p className="text-lg font-bold text-slate-900">{block.totalVillages}</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-[11px] text-slate-500">Urgent Villages</p>
              <p className="text-lg font-bold text-rose-600">{block.urgentVillages}</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-[11px] text-slate-500">Delayed Works</p>
              <p className="text-lg font-bold text-amber-600">{block.delayedWorks}</p>
            </div>
            <div className="rounded-xl border border-slate-200 p-3">
              <p className="text-[11px] text-slate-500">Funds Ready</p>
              <p className="text-lg font-bold text-emerald-600">
                ₹{block.fundsReadyCr.toFixed(1)} Cr
              </p>
            </div>
          </div>

          <div>
            <h5 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              Top Needs Breakdown
            </h5>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-sky-50 p-3">
                <p className="text-xs font-semibold text-sky-800">Water</p>
                <p className="text-base font-bold text-sky-900">
                  {block.topNeeds.water} Villages
                </p>
              </div>
              <div className="rounded-xl bg-orange-50 p-3">
                <p className="text-xs font-semibold text-orange-800">Roads</p>
                <p className="text-base font-bold text-orange-900">
                  {block.topNeeds.roads} Villages
                </p>
              </div>
              <div className="rounded-xl bg-violet-50 p-3">
                <p className="text-xs font-semibold text-violet-800">Drains</p>
                <p className="text-base font-bold text-violet-900">
                  {block.topNeeds.drains} Villages
                </p>
              </div>
            </div>
          </div>

          <div>
            <h5 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              Today's Priority Actions ({actions.length})
            </h5>
            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {actions.map((a) => (
                <div key={a.id} className="flex items-center justify-between px-3.5 py-2.5 text-xs">
                  <div>
                    <p className="font-semibold text-slate-900">{a.title}</p>
                    <p className="text-slate-500">
                      {a.scheme} • Est. ₹{a.estimatedCostLakhs}L
                    </p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-700">
                    {a.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="no-print flex items-center justify-end gap-2.5 border-t border-slate-100 px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-emerald-700"
          >
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </button>
        </div>
      </div>
    </div>
  );
};
