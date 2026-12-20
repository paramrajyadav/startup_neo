import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/solutionsData';

interface CaseStudiesSectionProps {
  onViewAll: () => void;
}

export function CaseStudiesSection({ onViewAll }: CaseStudiesSectionProps) {
  return (
    <section
      id="case-studies"
      className="py-14 sm:py-20 lg:py-28 border-t border-[#E4E7EC] bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D4ED8] mb-3">
              Client outcomes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#0F1419]">
              Measured results from live deployments
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475467]">
              Every engagement starts with a baseline audit and runs in parallel
              against your existing queues before cutting over to production.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1419] hover:text-[#1D4ED8] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Read full case studies
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="flex flex-col justify-between p-5 sm:p-7 bg-[#FAFAFA] border border-[#E4E7EC] rounded-xl"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#667085] mb-4 sm:mb-5">
                  <span className="font-medium text-[#0F1419]">
                    {study.company}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{study.industry}</span>
                </div>

                <p className="font-display text-4xl font-bold tracking-[-0.03em] text-[#0F1419] tabular-nums">
                  {study.headlineMetric}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#1D4ED8]">
                  {study.timeframe}
                </p>

                <p className="mt-2 text-xs text-[#667085]">
                  {study.solutionUsed}
                </p>

                <div className="mt-6 pt-5 border-t border-[#E4E7EC] space-y-3 text-sm leading-relaxed text-[#475467]">
                  <p>{study.challenge}</p>
                  <p>{study.outcome}</p>
                </div>
              </div>

              <blockquote className="mt-7 pt-5 border-t border-[#E4E7EC]">
                <p className="text-sm leading-relaxed text-[#0F1419]">
                  “{study.quote}”
                </p>
                <footer className="mt-3 text-xs text-[#667085]">
                  <span className="font-medium text-[#0F1419]">
                    {study.author}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{study.role}</span>
                </footer>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
