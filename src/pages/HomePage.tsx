import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CASE_STUDIES, SOLUTIONS, type SolutionId } from '../data/solutionsData';
import type { Route } from '../utils/router';
import { HeroSection } from '../components/HeroSection';
import { SolutionsSection } from '../components/SolutionsSection';
import { InteractiveWorkbench } from '../components/InteractiveWorkbench';
import { CaseStudiesSection } from '../components/CaseStudiesSection';

interface HomePageProps {
  onNavigate: (route: Route) => void;
}

type MobileSectionTab = 'solutions' | 'previews' | 'results';

const MOBILE_SECTION_TABS: { id: MobileSectionTab; label: string }[] = [
  { id: 'solutions', label: 'Solutions' },
  { id: 'previews', label: 'Live Demo' },
  { id: 'results', label: 'Results' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [activePreviewTab, setActivePreviewTab] = useState<SolutionId>('dubbing');
  const [mobileSolutionId, setMobileSolutionId] = useState<SolutionId>('dubbing');
  const [mobileCaseStudyId, setMobileCaseStudyId] = useState<string>(CASE_STUDIES[0].id);
  const [mobileSection, setMobileSection] = useState<MobileSectionTab>('solutions');
  const [openMenu, setOpenMenu] = useState<MobileSectionTab | null>(null);
  const tabBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (tabBarRef.current && !tabBarRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollToTabs = () => {
    window.setTimeout(() => {
      const target =
        document.getElementById('mobile-home-tabs') ??
        document.getElementById('previews');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  };

  const scrollToPreviews = () => {
    setMobileSection('previews');
    setOpenMenu(null);
    scrollToTabs();
  };

  const handleTabPress = (tabId: MobileSectionTab) => {
    if (mobileSection === tabId) {
      setOpenMenu((prev) => (prev === tabId ? null : tabId));
    } else {
      setMobileSection(tabId);
      setOpenMenu(tabId);
    }
  };

  return (
    <>
      <HeroSection
        onBookClick={() => onNavigate({ page: 'contact' })}
        onExploreClick={scrollToPreviews}
      />

      {/* Mobile sticky section tabs with quick-jump dropdown menus */}
      <div
        id="mobile-home-tabs"
        ref={tabBarRef}
        className="lg:hidden sticky top-16 z-30 bg-[#FAFAFA]/95 backdrop-blur-sm border-y border-[#E4E7EC] px-4 py-2.5 scroll-mt-16"
      >
        <div
          role="tablist"
          aria-label="Home page sections"
          className="grid grid-cols-3 gap-1 p-1 bg-[#E4E7EC]/70 rounded-lg"
        >
          {MOBILE_SECTION_TABS.map((tab) => {
            const active = mobileSection === tab.id;
            const expanded = openMenu === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-expanded={expanded}
                onClick={() => handleTabPress(tab.id)}
                className={`inline-flex items-center justify-center gap-1 px-2 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-white text-[#0F1419] shadow-xs'
                    : 'text-[#475467] hover:text-[#0F1419]'
                }`}
              >
                <span>{tab.label}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#667085] transition-transform duration-150 ${
                    expanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Bifurcated dropdown panel for the tapped tab */}
        {openMenu && (
          <div
            role="menu"
            className="mt-2 bg-white border border-[#E4E7EC] rounded-xl shadow-lg p-1.5 space-y-0.5"
          >
            {openMenu === 'solutions' && (
              <>
                {SOLUTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMobileSection('solutions');
                      setMobileSolutionId(item.id);
                      setOpenMenu(null);
                      scrollToTabs();
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      mobileSolutionId === item.id
                        ? 'bg-[#1D4ED8]/[0.07] text-[#1D4ED8] font-semibold'
                        : 'text-[#0F1419] hover:bg-[#F2F4F7]'
                    }`}
                  >
                    <span>
                      <span className="font-mono text-[#667085] mr-1.5">
                        {item.index}
                      </span>
                      {item.title}
                    </span>
                    <span className="text-[11px] text-[#667085] shrink-0">
                      {item.metric}
                    </span>
                  </button>
                ))}
              </>
            )}

            {openMenu === 'previews' && (
              <>
                {SOLUTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMobileSection('previews');
                      setActivePreviewTab(item.id);
                      setOpenMenu(null);
                      scrollToTabs();
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition-colors cursor-pointer ${
                      activePreviewTab === item.id
                        ? 'bg-[#1D4ED8]/[0.07] text-[#1D4ED8] font-semibold'
                        : 'text-[#0F1419] hover:bg-[#F2F4F7]'
                    }`}
                  >
                    <span className="font-mono text-[#667085] mr-1.5">
                      {item.index}
                    </span>
                    {item.title} Demo
                  </button>
                ))}
              </>
            )}

            {openMenu === 'results' && (
              <>
                {CASE_STUDIES.map((study) => (
                  <button
                    key={study.id}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMobileSection('results');
                      setMobileCaseStudyId(study.id);
                      setOpenMenu(null);
                      scrollToTabs();
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      mobileCaseStudyId === study.id
                        ? 'bg-[#1D4ED8]/[0.07] text-[#1D4ED8] font-semibold'
                        : 'text-[#0F1419] hover:bg-[#F2F4F7]'
                    }`}
                  >
                    <span>{study.company}</span>
                    <span className="font-mono text-[11px] text-[#1D4ED8] shrink-0">
                      {study.headlineMetric}
                    </span>
                  </button>
                ))}
              </>
            )}
          </div>
        )}
      </div>

      {/* Mobile shows only the active tab; Desktop shows all 3 sections */}
      <div className={mobileSection === 'solutions' ? 'block' : 'hidden lg:block'}>
        <SolutionsSection
          selectedMobileId={mobileSolutionId}
          onSelectMobileId={setMobileSolutionId}
          onOpenDetail={(id) =>
            onNavigate({ page: 'solution-detail', solutionId: id })
          }
          onViewAll={() => onNavigate({ page: 'solutions' })}
        />
      </div>

      <div className={mobileSection === 'previews' ? 'block' : 'hidden lg:block'}>
        <InteractiveWorkbench
          activeTab={activePreviewTab}
          onTabChange={setActivePreviewTab}
        />
      </div>

      <div className={mobileSection === 'results' ? 'block' : 'hidden lg:block'}>
        <CaseStudiesSection
          selectedMobileId={mobileCaseStudyId}
          onSelectMobileId={setMobileCaseStudyId}
          onViewAll={() => onNavigate({ page: 'case-studies' })}
        />
      </div>

      {/* Closing CTA band */}
      <section className="py-10 sm:py-16 lg:py-20 border-t border-[#E4E7EC] bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F1419]">
              Ready to pilot your first workflow?
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-[#475467]">
              Run a two-week parallel sandbox on anonymized calls, scripts, or
              document packets before moving live traffic.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap cursor-pointer text-center"
            >
              Book Consultation
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="px-5 py-3 text-sm font-medium text-[#0F1419] bg-white border border-[#D0D5DD] hover:bg-[#F2F4F7] rounded-lg transition-colors whitespace-nowrap cursor-pointer text-center"
            >
              How we work
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
