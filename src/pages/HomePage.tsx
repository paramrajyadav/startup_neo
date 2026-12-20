import { useState } from 'react';
import type { SolutionId } from '../data/solutionsData';
import type { Route } from '../utils/router';
import { HeroSection } from '../components/HeroSection';
import { SolutionsSection } from '../components/SolutionsSection';
import { InteractiveWorkbench } from '../components/InteractiveWorkbench';
import { CaseStudiesSection } from '../components/CaseStudiesSection';

interface HomePageProps {
  onNavigate: (route: Route) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activePreviewTab, setActivePreviewTab] = useState<SolutionId>('dubbing');

  const scrollToPreviews = () => {
    const target = document.getElementById('previews');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <HeroSection
        onBookClick={() => onNavigate({ page: 'contact' })}
        onExploreClick={scrollToPreviews}
      />

      <SolutionsSection
        onOpenDetail={(id) =>
          onNavigate({ page: 'solution-detail', solutionId: id })
        }
        onViewAll={() => onNavigate({ page: 'solutions' })}
      />

      <InteractiveWorkbench
        activeTab={activePreviewTab}
        onTabChange={setActivePreviewTab}
      />

      <CaseStudiesSection
        onViewAll={() => onNavigate({ page: 'case-studies' })}
      />

      {/* Closing CTA band */}
      <section className="py-12 sm:py-16 lg:py-20 border-t border-[#E4E7EC] bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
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
