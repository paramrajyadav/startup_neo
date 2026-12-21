import type { Route } from '../utils/router';

interface FooterProps {
  onNavigate: (route: Route) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E4E7EC] bg-white py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-[#E4E7EC]">
          <div className="sm:col-span-2 md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              className="font-display text-xl font-bold tracking-tight text-[#0F1419] cursor-pointer"
            >
              Illimite Pvt Ltd
            </button>
            <p className="mt-3 text-sm leading-relaxed text-[#475467] max-w-sm">
              Applied AI systems for voice localization, customer call
              operations, sales qualification, and automated document extraction.
            </p>
            <p className="mt-4 text-xs text-[#667085]">
              San Francisco · London · Singapore
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <p className="font-medium text-[#0F1419] mb-2">Solutions</p>
            <ul className="space-y-1 text-[#475467]">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'solution-detail', solutionId: 'dubbing' })
                  }
                  className="py-1 hover:text-[#0F1419] transition-colors cursor-pointer"
                >
                  Voice Dubbing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'solution-detail',
                      solutionId: 'call-center',
                    })
                  }
                  className="py-1 hover:text-[#0F1419] transition-colors cursor-pointer"
                >
                  Call Center Solutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'solution-detail',
                      solutionId: 'sales-agent',
                    })
                  }
                  className="py-1 hover:text-[#0F1419] transition-colors cursor-pointer"
                >
                  Sales Agents
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'solution-detail',
                      solutionId: 'documents',
                    })
                  }
                  className="py-1 hover:text-[#0F1419] transition-colors cursor-pointer"
                >
                  Document Processing
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2 text-sm">
            <p className="font-medium text-[#0F1419] mb-2">Company</p>
            <ul className="space-y-1 text-[#475467]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'solutions' })}
                  className="py-1 hover:text-[#0F1419] transition-colors cursor-pointer"
                >
                  All Solutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'case-studies' })}
                  className="py-1 hover:text-[#0F1419] transition-colors cursor-pointer"
                >
                  Case Studies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="py-1 hover:text-[#0F1419] transition-colors cursor-pointer"
                >
                  About & Process
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="py-1 hover:text-[#0F1419] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <p className="font-medium text-[#0F1419] mb-3">Direct</p>
            <a
              href="mailto:hello@illimite.com"
              className="block text-[#475467] hover:text-[#1D4ED8] transition-colors"
            >
              hello@illimite.com
            </a>
            <a
              href="tel:+919289445629"
              className="block text-[#475467] hover:text-[#1D4ED8] transition-colors font-mono text-xs sm:text-sm tabular-nums"
            >
              +91 92894 45629
            </a>
            <p className="text-xs text-[#667085] pt-1">SOC 2 Type II · GDPR</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#667085]">
          <p>© {year} Illimite Pvt Ltd. All rights reserved.</p>
          <p>Privacy · Security · Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}
