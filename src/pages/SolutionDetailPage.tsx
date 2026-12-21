import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import {
  CALL_CENTER_SUB_SOLUTIONS,
  SOLUTIONS,
  SOLUTION_DETAILS,
  type SolutionId,
} from '../data/solutionsData';
import { ResilientImage } from '../components/ResilientImage';
import { DubbingPreview } from '../components/previews/DubbingPreview';
import {
  CallCenterPreview,
  type CallCenterMode,
} from '../components/previews/CallCenterPreview';
import { SalesAgentPreview } from '../components/previews/SalesAgentPreview';
import { DocumentPreview } from '../components/previews/DocumentPreview';
import type { Route, SolutionDetailTab } from '../utils/router';

interface SolutionDetailPageProps {
  solutionId: SolutionId;
  initialTab?: SolutionDetailTab;
  onNavigate: (route: Route) => void;
}

type SpecAccordionKey = 'deliverables' | 'integrations' | 'security';

export function SolutionDetailPage({
  solutionId,
  initialTab,
  onNavigate,
}: SolutionDetailPageProps) {
  const [callCenterMode, setCallCenterMode] = useState<CallCenterMode>('training');
  const [mobileSection, setMobileSection] = useState<SolutionDetailTab>(
    initialTab ?? 'preview'
  );
  const [openSpec, setOpenSpec] = useState<SpecAccordionKey>('deliverables');

  useEffect(() => {
    if (initialTab) {
      setMobileSection(initialTab);
    }
  }, [initialTab, solutionId]);

  const index = Math.max(
    0,
    SOLUTIONS.findIndex((s) => s.id === solutionId)
  );
  const solution = SOLUTIONS[index];
  const detail = SOLUTION_DETAILS[solution.id];

  const prevSolution = SOLUTIONS[(index - 1 + SOLUTIONS.length) % SOLUTIONS.length];
  const nextSolution = SOLUTIONS[(index + 1) % SOLUTIONS.length];

  const scrollToPreview = () => {
    setMobileSection('preview');
    window.setTimeout(() => {
      const target = document.getElementById('detail-preview');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  };

  const jumpToCallCenterMode = (mode: CallCenterMode) => {
    setCallCenterMode(mode);
    scrollToPreview();
  };

  return (
    <div className="bg-[#FAFAFA]">
      {/* Breadcrumb + Dedicated Hero */}
      <section className="pt-8 pb-10 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-20 border-b border-[#E4E7EC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-[#667085]"
            >
              <button
                type="button"
                onClick={() => onNavigate({ page: 'solutions' })}
                className="hover:text-[#0F1419] underline-offset-4 hover:underline transition-colors cursor-pointer"
              >
                Solutions
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#0F1419] font-medium">{solution.title}</span>
            </nav>

            <label className="inline-flex items-center gap-2 text-xs text-[#667085]">
              <span className="sr-only">Switch solution</span>
              <select
                value={solution.id}
                onChange={(e) =>
                  onNavigate({
                    page: 'solution-detail',
                    solutionId: e.target.value as SolutionId,
                    tab: mobileSection,
                  })
                }
                className="px-3 py-1.5 text-base sm:text-xs font-medium text-[#0F1419] bg-[#FAFAFA] border border-[#D0D5DD] rounded-lg cursor-pointer"
              >
                {SOLUTIONS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.index} {item.title}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#667085] mb-4">
                <span className="font-mono tabular-nums">{solution.index}</span>
                <span aria-hidden="true">·</span>
                <span>{solution.category}</span>
                <span aria-hidden="true">·</span>
                <span>{detail.deploymentTime} rollout</span>
              </div>

              <h1 className="font-display font-bold tracking-[-0.03em] text-[#0F1419] leading-[1.08] text-[clamp(1.85rem,3.6vw,3.25rem)]">
                {detail.leadHeadline}
              </h1>

              <p className="mt-4 sm:mt-5 text-[15px] sm:text-base leading-[1.65] text-[#475467] max-w-xl">
                {detail.overview}
              </p>

              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-5">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'contact', preselected: solution.id })
                  }
                  className="px-6 py-3.5 sm:py-3 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap cursor-pointer text-center"
                >
                  Schedule Discovery Call
                </button>
                <button
                  type="button"
                  onClick={scrollToPreview}
                  className="py-2 sm:py-0 text-sm font-medium text-[#0F1419] hover:text-[#1D4ED8] underline-offset-4 hover:underline transition-colors whitespace-nowrap cursor-pointer text-center"
                >
                  Jump to live preview
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] lg:min-h-[380px] rounded-xl overflow-hidden border border-[#E4E7EC] bg-[#F2F4F7]">
                <ResilientImage
                  src={solution.image}
                  alt={solution.imageAlt}
                  fallbackLabel={solution.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3-stat band */}
          <div className="mt-12 pt-8 border-t border-[#E4E7EC] grid grid-cols-1 sm:grid-cols-3 gap-8">
            {detail.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-mono text-3xl font-medium tracking-tight text-[#0F1419] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-[#475467]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile section tabs */}
      <div className="lg:hidden sticky top-16 z-30 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E4E7EC] px-4 py-2.5">
        <div
          role="tablist"
          aria-label="Solution page sections"
          className="grid grid-cols-2 gap-1 p-1 bg-[#E4E7EC]/70 rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobileSection === 'preview'}
            onClick={() => setMobileSection('preview')}
            className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              mobileSection === 'preview'
                ? 'bg-white text-[#0F1419] shadow-xs'
                : 'text-[#475467] hover:text-[#0F1419]'
            }`}
          >
            Live Preview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobileSection === 'included'}
            onClick={() => setMobileSection('included')}
            className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              mobileSection === 'included'
                ? 'bg-white text-[#0F1419] shadow-xs'
                : 'text-[#475467] hover:text-[#0F1419]'
            }`}
          >
            {solution.id === 'call-center' ? 'Modules & Specs' : 'Included & Specs'}
          </button>
        </div>
      </div>

      {/* Dedicated 2-module breakdown for Call Center */}
      {solution.id === 'call-center' && (
        <section
          className={`py-8 sm:py-16 lg:py-20 border-b border-[#E4E7EC] bg-[#FAFAFA] ${
            mobileSection === 'included' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div className="max-w-2xl mb-8 sm:mb-10">
              <p className="text-sm font-medium text-[#1D4ED8] mb-2">
                Two dedicated solutions
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F1419]">
                Agent training before the call, SOP assessment after
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {CALL_CENTER_SUB_SOLUTIONS.map((sub) => (
                <article
                  key={sub.id}
                  className="bg-white border border-[#E4E7EC] rounded-xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#667085] mb-3">
                      <span className="font-mono tabular-nums">{sub.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{sub.audience}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#1D4ED8] font-medium">
                        {sub.metric}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#0F1419]">
                      {sub.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-relaxed text-[#475467]">
                      {sub.description}
                    </p>

                    <ul className="mt-5 pt-5 border-t border-[#E4E7EC] space-y-2.5 text-sm text-[#475467]">
                      {sub.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-baseline gap-2.5">
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-[#98A2B3]"
                          >
                            —
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => jumpToCallCenterMode(sub.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] underline-offset-4 hover:underline transition-colors cursor-pointer"
                    >
                      Try {sub.id === 'training' ? 'Agent Training' : 'SOP Assessment'} preview
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Capabilities, Integrations, Security (collapsible dropdown accordions on mobile) */}
      <section
        className={`py-8 sm:py-16 lg:py-20 ${
          mobileSection === 'included' ? 'block' : 'hidden lg:block'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10">
          <div className="lg:col-span-6 bg-white border border-[#E4E7EC] rounded-xl p-5 sm:p-7 lg:p-8">
            <button
              type="button"
              aria-expanded={openSpec === 'deliverables'}
              onClick={() =>
                setOpenSpec((prev) =>
                  prev === 'deliverables' ? 'integrations' : 'deliverables'
                )
              }
              className="w-full flex items-center justify-between gap-3 text-left lg:pointer-events-none"
            >
              <h2 className="font-display text-lg sm:text-xl font-semibold text-[#0F1419]">
                What is included
              </h2>
              <ChevronDown
                className={`w-4 h-4 text-[#667085] lg:hidden transition-transform duration-150 ${
                  openSpec === 'deliverables' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <ul
              className={`mt-4 sm:mt-5 divide-y divide-[#E4E7EC] text-sm text-[#475467] ${
                openSpec === 'deliverables' ? 'block' : 'hidden lg:block'
              }`}
            >
              {detail.deliverables.map((item) => (
                <li key={item} className="py-3 sm:py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-3">
                  <span aria-hidden="true" className="font-mono text-xs text-[#1D4ED8]">
                    —
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="bg-white border border-[#E4E7EC] rounded-xl p-5 sm:p-7 lg:p-8">
              <button
                type="button"
                aria-expanded={openSpec === 'integrations'}
                onClick={() =>
                  setOpenSpec((prev) =>
                    prev === 'integrations' ? 'deliverables' : 'integrations'
                  )
                }
                className="w-full flex items-center justify-between gap-3 text-left lg:pointer-events-none"
              >
                <h2 className="font-display text-lg sm:text-xl font-semibold text-[#0F1419]">
                  Native integrations
                </h2>
                <ChevronDown
                  className={`w-4 h-4 text-[#667085] lg:hidden transition-transform duration-150 ${
                    openSpec === 'integrations' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <p
                className={`mt-3 text-sm leading-relaxed text-[#475467] ${
                  openSpec === 'integrations' ? 'block' : 'hidden lg:block'
                }`}
              >
                {detail.integrations.join(' · ')}
              </p>
            </div>

            <div className="bg-white border border-[#E4E7EC] rounded-xl p-5 sm:p-7 lg:p-8">
              <button
                type="button"
                aria-expanded={openSpec === 'security'}
                onClick={() =>
                  setOpenSpec((prev) =>
                    prev === 'security' ? 'deliverables' : 'security'
                  )
                }
                className="w-full flex items-center justify-between gap-3 text-left lg:pointer-events-none"
              >
                <h2 className="font-display text-lg sm:text-xl font-semibold text-[#0F1419]">
                  Security & governance
                </h2>
                <ChevronDown
                  className={`w-4 h-4 text-[#667085] lg:hidden transition-transform duration-150 ${
                    openSpec === 'security' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <ul
                className={`mt-3.5 sm:mt-4 space-y-2.5 text-sm text-[#475467] ${
                  openSpec === 'security' ? 'block' : 'hidden lg:block'
                }`}
              >
                {detail.securityNotes.map((note) => (
                  <li key={note} className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="font-mono text-xs text-[#98A2B3]">
                      —
                    </span>
                    <span className="leading-relaxed">{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Interactive Preview for this exact solution */}
      <section
        id="detail-preview"
        className={`py-8 sm:py-16 lg:py-20 border-t border-[#E4E7EC] bg-white scroll-mt-28 ${
          mobileSection === 'preview' ? 'block' : 'hidden lg:block'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl mb-6 sm:mb-8">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">
              Interactive preview
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F1419]">
              Sample {solution.title} workspace
            </h2>
          </div>

          <div className="bg-white border border-[#E4E7EC] rounded-xl overflow-hidden">
            {solution.id === 'dubbing' && <DubbingPreview />}
            {solution.id === 'call-center' && (
              <CallCenterPreview initialMode={callCenterMode} />
            )}
            {solution.id === 'sales-agent' && <SalesAgentPreview />}
            {solution.id === 'documents' && <DocumentPreview />}
          </div>
        </div>
      </section>

      {/* Adjacent solution pagination */}
      <section className="py-10 sm:py-12 border-t border-[#E4E7EC] bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <button
            type="button"
            onClick={() =>
              onNavigate({ page: 'solution-detail', solutionId: prevSolution.id })
            }
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <ArrowLeft
              className="w-4 h-4 text-[#667085] group-hover:text-[#1D4ED8] transition-colors shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs text-[#667085]">Previous solution</p>
              <p className="font-display text-base font-semibold text-[#0F1419] group-hover:text-[#1D4ED8] transition-colors">
                {prevSolution.title}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigate({ page: 'solution-detail', solutionId: nextSolution.id })
            }
            className="flex items-center gap-3 text-left sm:text-right sm:flex-row-reverse group cursor-pointer"
          >
            <ArrowRight
              className="w-4 h-4 text-[#667085] group-hover:text-[#1D4ED8] transition-colors shrink-0"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs text-[#667085]">Next solution</p>
              <p className="font-display text-base font-semibold text-[#0F1419] group-hover:text-[#1D4ED8] transition-colors">
                {nextSolution.title}
              </p>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}
