import type { KeyboardEvent } from 'react';
import type { SolutionId } from '../data/solutionsData';
import { DubbingPreview } from './previews/DubbingPreview';
import { CallCenterPreview } from './previews/CallCenterPreview';
import { SalesAgentPreview } from './previews/SalesAgentPreview';
import { DocumentPreview } from './previews/DocumentPreview';

interface InteractiveWorkbenchProps {
  activeTab: SolutionId;
  onTabChange: (tab: SolutionId) => void;
}

const PREVIEW_TABS: { id: SolutionId; label: string }[] = [
  { id: 'dubbing', label: 'Voice Dubbing' },
  { id: 'call-center', label: 'Call Center' },
  { id: 'sales-agent', label: 'Sales Agent' },
  { id: 'documents', label: 'Document Processing' },
];

export function InteractiveWorkbench({
  activeTab,
  onTabChange,
}: InteractiveWorkbenchProps) {
  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const nextIdx = (idx + delta + PREVIEW_TABS.length) % PREVIEW_TABS.length;
    const nextTab = PREVIEW_TABS[nextIdx];
    onTabChange(nextTab.id);
    document.getElementById(`workbench-tab-${nextTab.id}`)?.focus();
  };

  return (
    <section
      id="previews"
      className="py-14 sm:py-20 lg:py-28 border-t border-[#E4E7EC] bg-[#FAFAFA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1D4ED8] mb-3">
              Interactive previews
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0F1419]">
              Inspect how each workflow behaves
            </h2>
            <p className="mt-3 text-base text-[#475467]">
              Explore sample outputs for all four practice areas using realistic
              production schemas and anonymized business documents.
            </p>
          </div>

          {/* Interactive segmented control */}
          <div
            role="tablist"
            aria-label="Solution preview switcher"
            className="grid grid-cols-2 w-full sm:inline-flex sm:w-auto sm:flex-wrap gap-1 p-1 bg-[#E4E7EC]/60 rounded-lg"
          >
            {PREVIEW_TABS.map((tab, idx) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`workbench-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="workbench-tabpanel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => onTabChange(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`px-3 sm:px-3.5 py-2.5 sm:py-2 text-xs sm:text-sm font-medium rounded-md transition-colors text-center leading-tight cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#0F1419] shadow-xs'
                      : 'text-[#475467] hover:text-[#0F1419]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single-elevation container */}
        <div
          id="workbench-tabpanel"
          role="tabpanel"
          aria-labelledby={`workbench-tab-${activeTab}`}
          className="bg-white border border-[#E4E7EC] rounded-xl overflow-hidden"
        >
          {activeTab === 'dubbing' && <DubbingPreview />}
          {activeTab === 'call-center' && <CallCenterPreview />}
          {activeTab === 'sales-agent' && <SalesAgentPreview />}
          {activeTab === 'documents' && <DocumentPreview />}
        </div>
      </div>
    </section>
  );
}
