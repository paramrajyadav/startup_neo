import {
  COMPANY_PRINCIPLES,
  LEADERSHIP_TEAM,
  OFFICES,
  PROCESS_STEPS,
} from '../data/solutionsData';
import type { Route } from '../utils/router';

interface AboutPageProps {
  onNavigate: (route: Route) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#FAFAFA]">
      <section className="pt-10 pb-10 sm:pt-14 sm:pb-12 lg:pt-20 lg:pb-16 border-b border-[#E4E7EC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-sm font-medium text-[#1D4ED8] mb-3">About Illimite Pvt Ltd</p>
          <h1 className="font-display font-bold tracking-[-0.03em] text-[#0F1419] leading-[1.08] text-[clamp(1.9rem,4vw,3.5rem)] max-w-3xl">
            Engineering reliable automation for voice, sales, and document teams
          </h1>
          <p className="mt-4 sm:mt-5 text-[15px] sm:text-base lg:text-[17px] leading-[1.65] text-[#475467] max-w-2xl">
            Illimite Pvt Ltd was founded to bridge the gap between raw model
            demos and dependable day-to-day operations. We deliver production
            pipelines with explicit guardrails, clean human handoffs, and
            measurable unit economics.
          </p>
        </div>
      </section>

      {/* Operating principles */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F1419] mb-8 sm:mb-10">
            Operating principles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {COMPANY_PRINCIPLES.map((item) => (
              <div
                key={item.index}
                className="bg-white border border-[#E4E7EC] rounded-xl p-5 sm:p-7 lg:p-8"
              >
                <p className="font-mono text-xs text-[#667085] mb-3 tabular-nums">
                  {item.index}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#0F1419]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475467]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-stage rollout process */}
      <section className="py-12 sm:py-16 lg:py-24 border-t border-[#E4E7EC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-8 sm:mb-12">
            <p className="text-sm font-medium text-[#1D4ED8] mb-2">
              Delivery cadence
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F1419]">
              From baseline audit to live production in five weeks
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.index}
                className="p-6 bg-[#FAFAFA] border border-[#E4E7EC] rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#667085] mb-4">
                    <span className="font-mono tabular-nums">{step.index}</span>
                    <span className="font-mono">{step.duration}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#0F1419]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475467]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-12 sm:py-16 lg:py-24 border-t border-[#E4E7EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F1419] mb-8 sm:mb-10">
            Leadership
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERSHIP_TEAM.map((person) => (
              <div
                key={person.name}
                className="bg-white border border-[#E4E7EC] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#667085] mb-3">{person.location}</p>
                  <h3 className="font-display text-lg font-semibold text-[#0F1419]">
                    {person.name}
                  </h3>
                  <p className="text-sm text-[#1D4ED8] mt-0.5">{person.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475467]">
                    {person.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offices & Compliance */}
      <section className="py-12 sm:py-16 lg:py-20 border-t border-[#E4E7EC] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F1419]">
                Offices
              </h2>
              <p className="mt-1.5 text-sm text-[#475467]">
                SOC 2 Type II compliant · GDPR ready · US, EU, and APAC data
                residency
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="w-full sm:w-auto px-5 py-3 sm:py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center"
            >
              Get in touch
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFICES.map((office) => (
              <div
                key={office.city}
                className="p-6 bg-[#FAFAFA] border border-[#E4E7EC] rounded-xl"
              >
                <p className="text-xs text-[#667085]">{office.region}</p>
                <h3 className="font-display text-xl font-semibold text-[#0F1419] mt-1">
                  {office.city}
                </h3>
                <p className="mt-3 text-sm text-[#475467]">{office.address}</p>
                <p className="mt-2 font-mono text-xs text-[#667085]">
                  {office.hours}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
