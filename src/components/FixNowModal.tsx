import React, { useState } from 'react';
import { CheckCircle2, IndianRupee, UserCheck, X } from 'lucide-react';
import type { PriorityAction, PriorityStatus } from '../types';

interface FixNowModalProps {
  action: PriorityAction | null;
  onClose: () => void;
  onApplyFix: (
    id: string,
    updates: {
      status: PriorityStatus;
      assignedEngineer: string;
      scheme: string;
    }
  ) => void;
}

const ENGINEERS = [
  'Er. S. Karthikeyan (AE)',
  'Er. M. Nithya (AE)',
  'Er. R. Balasubramanian (AEE)',
  'Er. P. Kavitha (AE)',
  'Er. V. Aravind (AE)',
];

const SCHEMES = [
  'Jal Jeevan Mission',
  'PMGSY Rural Roads',
  'TNSG Rural Development',
  'Swachh Bharat Mission (G)',
];

export const FixNowModal: React.FC<FixNowModalProps> = ({
  action,
  onClose,
  onApplyFix,
}) => {
  const [engineer, setEngineer] = useState(
    action?.assignedEngineer ?? ENGINEERS[0]
  );
  const [scheme, setScheme] = useState(action?.scheme ?? SCHEMES[0]);
  const [status, setStatus] = useState<PriorityStatus>('In Progress');

  if (!action) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
              DRDA Action Dispatch
            </span>
            <h3 className="mt-1.5 text-base font-bold text-slate-900">
              {action.title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {action.block} Block • {action.residentsAffected.toLocaleString()} residents affected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
            <p className="font-semibold text-slate-900">Field Issue Report</p>
            <p className="mt-1 leading-relaxed">{action.description}</p>
            <div className="mt-2 flex flex-wrap gap-3 font-medium text-slate-600">
              <span>Gap: {action.gapPercent}%</span>
              <span>Est. Cost: ₹{action.estimatedCostLakhs} Lakhs</span>
            </div>
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <UserCheck className="h-4 w-4 text-emerald-600" />
              Assign Field Engineer
            </label>
            <select
              value={engineer}
              onChange={(e) => setEngineer(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            >
              {ENGINEERS.map((eng) => (
                <option key={eng} value={eng}>
                  {eng}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <IndianRupee className="h-4 w-4 text-emerald-600" />
              Allocate Under Government Scheme
            </label>
            <select
              value={scheme}
              onChange={(e) => setScheme(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            >
              {SCHEMES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Action Status
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['In Progress', 'Resolved'] as PriorityStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatus(st)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    status === st
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {st === 'In Progress' ? 'Dispatch Team (In Progress)' : 'Mark Resolved'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onApplyFix(action.id, { status, assignedEngineer: engineer, scheme });
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-emerald-700"
          >
            <CheckCircle2 className="h-4 w-4" />
            Confirm & Dispatch
          </button>
        </div>
      </div>
    </div>
  );
};
