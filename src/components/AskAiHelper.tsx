import React, { useState } from 'react';
import { Bot, ChevronRight, Sparkles } from 'lucide-react';
import type {
  BlockSummary,
  ChatMessage,
  GovtScheme,
  PriorityAction,
} from '../types';

interface AskAiHelperProps {
  block: BlockSummary;
  actions: PriorityAction[];
  schemes: GovtScheme[];
  fullWidth?: boolean;
}

const QUICK_PROMPTS = [
  'Show urgent water needs',
  'Check road funds',
  'Block report',
];

export const AskAiHelper: React.FC<AskAiHelperProps> = ({
  block,
  actions,
  schemes,
  fullWidth = false,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'ai',
      text: 'Hello! How can I help you today?',
      timestamp: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');

  const buildAiReply = (query: string): ChatMessage => {
    const q = query.toLowerCase();
    const waterUrgent = actions.filter(
      (a) => a.category === 'water' && a.status === 'Urgent'
    );
    const roadScheme = schemes.find((s) => s.shortCode === 'PMGSY');

    if (q.includes('water')) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: `${block.topNeeds.water} villages in ${block.name} need water intervention. Priority cases include ${
          waterUrgent.map((w) => w.panchayat).join(', ') ||
          'Agastheeswaram & Rajakkamangalam'
        }.`,
        timestamp: 'Now',
        highlights: [
          { label: 'Water Gap Villages', value: `${block.topNeeds.water}`, tone: 'blue' },
          {
            label: 'Urgent Water Cases',
            value: `${waterUrgent.length || 2} Active`,
            tone: 'red',
          },
          { label: 'Recommended Scheme', value: 'Jal Jeevan Mission (90%)', tone: 'green' },
        ],
      };
    }

    if (q.includes('road') || q.includes('fund')) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: `Road infrastructure currently affects ${block.topNeeds.roads} villages in ${block.name}. Under ${
          roadScheme?.name ?? 'PMGSY Rural Roads'
        }, ₹${((roadScheme?.totalAllocatedCr ?? 14) - (roadScheme?.utilizedCr ?? 8.4)).toFixed(2)} Cr remains unallocated for immediate road repairs like Suchindram.`,
        timestamp: 'Now',
        highlights: [
          { label: 'PMGSY Allocated', value: `${roadScheme?.fundedPercent ?? 60}%`, tone: 'amber' },
          { label: 'Block Funds Ready', value: `₹${block.fundsReadyCr} Cr`, tone: 'green' },
        ],
      };
    }

    if (q.includes('report') || q.includes('block') || q.includes('summary')) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: `${block.name} Block Snapshot: ${block.totalVillages} total villages, ${block.urgentVillages} urgent villages needing immediate care, ${block.delayedWorks} delayed works, and ₹${block.fundsReadyCr} Cr ready for sanction. Click "Save PDF Report" in the header to export.`,
        timestamp: 'Now',
        highlights: [
          { label: 'Total Villages', value: `${block.totalVillages}`, tone: 'blue' },
          { label: 'Urgent', value: `${block.urgentVillages}`, tone: 'red' },
          { label: 'Delayed Works', value: `${block.delayedWorks}`, tone: 'amber' },
          { label: 'Funds Ready', value: `₹${block.fundsReadyCr} Cr`, tone: 'green' },
        ],
      };
    }

    return {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      text: `For ${block.name}, the top priority is Water (${block.topNeeds.water} villages), followed by Roads (${block.topNeeds.roads}) and Drains (${block.topNeeds.drains}). ${block.urgentVillages} villages require urgent attention today.`,
      timestamp: 'Now',
    };
  };

  const handleSend = (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: 'Now',
    };
    const aiMsg = buildAiReply(trimmed);
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    if (!textToSend) setInput('');
  };

  const toneBadge: Record<string, string> = {
    blue: 'bg-sky-50 text-sky-700 border-sky-200',
    red: 'bg-rose-50 text-rose-700 border-rose-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  return (
    <aside
      className={`flex flex-col rounded-2xl border border-slate-200 bg-white shadow-xs ${
        fullWidth ? 'min-h-[600px]' : 'h-full min-h-[540px]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900">Ask AI Helper</h2>
            <p className="flex items-center gap-1 text-[11px] font-medium text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              DRDA Data Copilot
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
          <Sparkles className="h-3 w-3" />
          Live
        </span>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/50 p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                msg.sender === 'user'
                  ? 'rounded-br-sm bg-emerald-600 text-white'
                  : 'rounded-bl-sm border border-slate-200 bg-white text-slate-700'
              }`}
            >
              <p>{msg.text}</p>

              {msg.highlights && msg.highlights.length > 0 && (
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  {msg.highlights.map((h) => (
                    <div
                      key={h.label}
                      className={`rounded-lg border px-2 py-1.5 ${
                        toneBadge[h.tone ?? 'blue']
                      }`}
                    >
                      <p className="text-[10px] opacity-80">{h.label}</p>
                      <p className="text-xs font-bold">{h.value}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Quick Prompt Chips (exact wording from Image 1) */}
        <div className="pt-1">
          <p className="mb-2 text-[11px] font-semibold text-slate-400">
            Suggested queries
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSend(prompt)}
                className="rounded-full border border-dashed border-indigo-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-800"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Input Footer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="border-t border-slate-100 bg-white p-3"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type question here..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/15"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-700 active:scale-[0.99]"
          >
            Send
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>
    </aside>
  );
};
