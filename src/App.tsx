import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Droplets,
  Home,
  Route,
  Sun,
  Waves,
} from 'lucide-react';
import { AskAiHelper } from './components/AskAiHelper';
import { FixNowModal } from './components/FixNowModal';
import { GovtFundsView } from './components/GovtFundsView';
import { Header } from './components/Header';
import { KpiCards } from './components/KpiCards';
import { MapPlaceholder } from './components/MapPlaceholder';
import { PdfReportModal } from './components/PdfReportModal';
import { PriorityActions } from './components/PriorityActions';
import { Sidebar } from './components/Sidebar';
import { TopNeedsCard } from './components/TopNeedsCard';
import { VillageNeedsView } from './components/VillageNeedsView';
import {
  BLOCK_SUMMARIES,
  INITIAL_GOVT_SCHEMES,
  INITIAL_PRIORITY_ACTIONS,
  INITIAL_VILLAGE_NEEDS,
} from './data/drdaData';
import type {
  NavSection,
  NeedCategory,
  PriorityAction,
  PriorityStatus,
} from './types';

const CATEGORY_CHIPS: {
  id: NeedCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'all', label: 'All Villages', icon: Home },
  { id: 'water', label: 'Water Needs', icon: Droplets },
  { id: 'roads', label: 'Roads', icon: Route },
  { id: 'drains', label: 'Drainage', icon: Waves },
  { id: 'solar', label: 'Solar Lights', icon: Sun },
  { id: 'urgent', label: 'Urgent Only', icon: AlertTriangle },
];

export function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [selectedBlockId, setSelectedBlockId] = useState<string>('agastheeswaram');
  const [activeCategory, setActiveCategory] = useState<NeedCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);

  const [priorityActions, setPriorityActions] = useState(INITIAL_PRIORITY_ACTIONS);
  const [villageNeeds, setVillageNeeds] = useState(INITIAL_VILLAGE_NEEDS);
  const [schemes, setSchemes] = useState(INITIAL_GOVT_SCHEMES);

  const [fixingAction, setFixingAction] = useState<PriorityAction | null>(null);
  const [pdfOpen, setPdfOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const currentBlock = useMemo(
    () =>
      BLOCK_SUMMARIES.find((b) => b.id === selectedBlockId) ?? BLOCK_SUMMARIES[0],
    [selectedBlockId]
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const filteredActions = useMemo(() => {
    return priorityActions.filter((action) => {
      const matchesBlock =
        selectedBlockId === 'all' ||
        selectedBlockId === 'agastheeswaram'
          ? true
          : action.block.toLowerCase() === currentBlock.name.toLowerCase();

      const matchesCategory =
        activeCategory === 'all'
          ? true
          : activeCategory === 'urgent'
            ? action.status === 'Urgent'
            : action.category === activeCategory;

      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        action.title.toLowerCase().includes(q) ||
        action.panchayat.toLowerCase().includes(q) ||
        action.scheme.toLowerCase().includes(q) ||
        action.description.toLowerCase().includes(q);

      return matchesBlock && matchesCategory && matchesQuery;
    });
  }, [priorityActions, selectedBlockId, currentBlock.name, activeCategory, searchQuery]);

  const filteredNeeds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return villageNeeds.filter((item) => {
      const matchesQuery =
        !q ||
        item.panchayat.toLowerCase().includes(q) ||
        item.block.toLowerCase().includes(q) ||
        item.issueSummary.toLowerCase().includes(q) ||
        item.recommendedScheme.toLowerCase().includes(q);
      return matchesQuery;
    });
  }, [villageNeeds, searchQuery]);

  const handleApplyFix = (
    id: string,
    updates: { status: PriorityStatus; assignedEngineer: string; scheme: string }
  ) => {
    setPriorityActions((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: updates.status,
              assignedEngineer: updates.assignedEngineer,
              scheme: updates.scheme,
              updatedAt: 'Updated just now',
            }
          : a
      )
    );
    showToast(`Action updated (${updates.status}) and assigned to ${updates.assignedEngineer}`);
  };

  const handleApplyVillageFund = (id: string) => {
    setVillageNeeds((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, fundStatus: 'Sanctioned', status: 'Good' } : v
      )
    );
    showToast('Fund application sanctioned under DRDA district allocation');
  };

  const handleReleaseTranche = (id: string) => {
    setSchemes((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const nextPct = Math.min(100, s.fundedPercent + 10);
        const nextUtilized = Number(
          ((s.totalAllocatedCr * nextPct) / 100).toFixed(2)
        );
        return {
          ...s,
          fundedPercent: nextPct,
          utilizedCr: nextUtilized,
          statusLabel: `${nextPct}% Funded`,
        };
      })
    );
    showToast('Next scheme grant tranche released to block treasury');
  };

  const urgentCount = priorityActions.filter((a) => a.status === 'Urgent').length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        blocks={BLOCK_SUMMARIES}
        selectedBlockId={selectedBlockId}
        onSelectBlock={setSelectedBlockId}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenPdfReport={() => setPdfOpen(true)}
        onToggleMobileNav={() => setMobileNavOpen(true)}
        urgentCount={urgentCount}
      />

      <div className="flex">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
          urgentBadgeCount={urgentCount}
        />

        <main className="min-w-0 flex-1 p-4 lg:p-6">
          {/* Category Filter Chips Strip (Image 2 aesthetic) */}
          {activeSection === 'home' && (
            <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {CATEGORY_CHIPS.map((chip) => {
                  const Icon = chip.icon;
                  const active = activeCategory === chip.id;
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => setActiveCategory(chip.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <Icon
                        className={`h-3.5 w-3.5 ${
                          active
                            ? 'text-white'
                            : chip.id === 'urgent'
                              ? 'text-amber-500'
                              : chip.id === 'water'
                                ? 'text-sky-500'
                                : chip.id === 'solar'
                                  ? 'text-amber-500'
                                  : 'text-slate-500'
                        }`}
                      />
                      {chip.label}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-medium text-slate-500">
                Showing: <strong className="text-slate-800">{currentBlock.name}</strong>
              </span>
            </div>
          )}

          {/* HOME VIEW: All Image 1 details in Image 2 clean UI format */}
          {activeSection === 'home' && (
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
              {/* Main Dashboard Area (Left/Center 8-9 cols) */}
              <div className="space-y-5 xl:col-span-8 2xl:col-span-9">
                <KpiCards
                  block={currentBlock}
                  onCardClick={(target) => {
                    if (target === 'urgent') setActiveCategory('urgent');
                    else if (target === 'all') setActiveCategory('all');
                    else if (target === 'needs') setActiveSection('needs');
                    else if (target === 'funds') setActiveSection('funds');
                  }}
                />

                {/* Map Slot + Top Needs Bar Chart Row */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <MapPlaceholder block={currentBlock} />
                  </div>
                  <div className="lg:col-span-5">
                    <TopNeedsCard
                      block={currentBlock}
                      activeCategory={activeCategory}
                      onSelectCategory={setActiveCategory}
                    />
                  </div>
                </div>

                {/* Today's Priority Actions */}
                <PriorityActions
                  actions={filteredActions}
                  onFixNow={(action) => setFixingAction(action)}
                  onViewAllNeeds={() => setActiveSection('needs')}
                />
              </div>

              {/* Right Panel: Ask AI Helper */}
              <div className="xl:col-span-4 2xl:col-span-3">
                <div className="xl:sticky xl:top-[82px]">
                  <AskAiHelper
                    block={currentBlock}
                    actions={priorityActions}
                    schemes={schemes}
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === 'needs' && (
            <VillageNeedsView
              needs={filteredNeeds}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              onApplyFund={handleApplyVillageFund}
            />
          )}

          {activeSection === 'funds' && (
            <GovtFundsView
              schemes={schemes}
              onReleaseTranche={handleReleaseTranche}
            />
          )}

          {activeSection === 'ai' && (
            <div className="mx-auto max-w-4xl">
              <AskAiHelper
                block={currentBlock}
                actions={priorityActions}
                schemes={schemes}
                fullWidth
              />
            </div>
          )}
        </main>
      </div>

      {/* Action & Report Modals */}
      <FixNowModal
        key={fixingAction?.id ?? 'closed'}
        action={fixingAction}
        onClose={() => setFixingAction(null)}
        onApplyFix={handleApplyFix}
      />

      <PdfReportModal
        open={pdfOpen}
        onClose={() => setPdfOpen(false)}
        block={currentBlock}
        actions={filteredActions}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="no-print fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
