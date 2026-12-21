import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/solutionsData';

interface CaseStudiesSectionProps {
  onViewAll: () => void;
  selectedMobileId?: string;
  onSelectMobileId?: (id: string) => void;
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="flex flex-col justify-between p-5 sm:p-7 bg-[#FAFAFA] border border-[#E4E7EC] rounded-xl">
      <div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#667085] mb-3.5 sm:mb-5">
          <span className="font-medium text-[#0F1419]">{study.company}</span>
          <span aria-hidden="true">·</span>
          <span>{study.industry}</span>
        </div>

        <p className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F1419] tabular-nums">
          {study.headlineMetric}
        </p>
        <p className="mt-1.5 text-sm font-medium text-[#1D4ED8]">
          {study.timeframe}
        </p>

        <p className="mt-1.5 text-xs text-[#667085]">{study.solutionUsed}</p>

        <div className="mt-4 sm:mt-6 pt-4 sm:pt-5 border-t border-[#E4E7EC] space-y-2.5 sm:space-y-3 text-sm leading-relaxed text-[#475467]">
          <p>{study.challenge}</p>
          <p>{study.outcome}</p>
        </div>
      </div>

      <blockquote className="mt-5 sm:mt-7 pt-4 sm:pt-5 border-t border-[#E4E7EC]">
        <p className="text-sm leading-relaxed text-[#0F1419]">“{study.quote}”</p>
        <footer className="mt-2.5 text-xs text-[#667085]">
          <span className="font-medium text-[#0F1419]">{study.author}</span>
          <span aria-hidden="true"> · </span>
          <span>{study.role}</span>
        </footer>
      </blockquote>
    </article>
  );
}

export function CaseStudiesSection({
  onViewAll,
  selectedMobileId,
  onSelectMobileId,
}: CaseStudiesSectionProps) {
  const [internalMobileId, setInternalMobileId] = useState(CASE_STUDIES[0].id);
  const mobileId = selectedMobileId ?? internalMobileId;
  const setMobileId = (id: string) => {
    setInternalMobileId(id);
    onSelectMobileId?.(id);
  };
  const activeStudy =
    CASE_STUDIES.find((c) => c.id === mobileId) ?? CASE_STUDIES[0];

  return (
    <section
      id="case-studies"
      className="py-8 sm:py-16 lg:py-28 border-t border-[#E4E7EC] bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 mb-5 sm:mb-10 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#1D4ED8] mb-2">
              Client outcomes
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.025em] text-[#0F1419]">
              Measured results from live deployments
            </h2>
            <p className="hidden sm:block mt-4 text-base leading-relaxed text-[#475467]">
              Every engagement starts with a baseline audit and runs in parallel
              against your existing queues before cutting over to production.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1419] hover:text-[#1D4ED8] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Read full case studies
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile tabbed view */}
        <div className="lg:hidden space-y-4">
          <div
            role="tablist"
            aria-label="Browse client case studies"
            className="grid grid-cols-3 gap-1 p-1 bg-[#E4E7EC]/60 rounded-lg"
          >
            {CASE_STUDIES.map((study) => {
              const active = study.id === mobileId;
              return (
                <button
                  key={study.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileId(study.id)}
                  className={`px-2 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer truncate ${
                    active
                      ? 'bg-white text-[#0F1419] shadow-xs'
                      : 'text-[#475467] hover:text-[#0F1419]'
                  }`}
                >
                  {study.company.split(' ')[0]}
                </button>
              );
            })}
          </div>

          <CaseStudyCard study={activeStudy} />
        </div>

        {/* Desktop 3-column grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study) => (
            <CaseStudyCard key={study.id} study={study} />
          ))}
        </div>
      </div>
    </section>
  );
}
