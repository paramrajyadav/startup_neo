import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SOLUTIONS } from '../data/solutionsData';
import type { AboutSection, Route } from '../utils/router';

interface NavbarProps {
  currentRoute: Route;
  onNavigate: (route: Route) => void;
}

type DropdownKey = 'solutions' | 'about';

const ABOUT_DROPDOWN_ITEMS: { section: AboutSection; label: string; detail: string }[] = [
  { section: 'principles', label: 'Operating Principles', detail: 'Guardrails & baselines' },
  { section: 'process', label: '5-Week Process', detail: 'Audit to live rollout' },
  { section: 'team', label: 'Leadership', detail: 'Founders & delivery leads' },
  { section: 'offices', label: 'Offices & Security', detail: 'Global locations & SLA' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<DropdownKey | null>('solutions');
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  const isActive = (page: Route['page']) => {
    if (page === 'solutions' && currentRoute.page === 'solution-detail') {
      return true;
    }
    return currentRoute.page === page;
  };

  const go = (route: Route) => {
    setMenuOpen(false);
    setOpenDropdown(null);
    onNavigate(route);
  };

  const toggleDesktopDropdown = (key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const toggleMobileSection = (key: DropdownKey) => {
    setMobileExpanded((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E4E7EC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => go({ page: 'home' })}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0F1419] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Illimite Pvt Ltd
        </button>

        {/* Zone 2: Desktop navigation with dropdown menus */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => go({ page: 'home' })}
            aria-current={isActive('home') ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 underline-offset-8 transition-colors cursor-pointer ${
              isActive('home')
                ? 'text-[#0F1419] underline decoration-2 decoration-[#1D4ED8]'
                : 'text-[#475467] hover:text-[#0F1419] hover:underline decoration-1'
            }`}
          >
            Home
          </button>

          {/* Solutions dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'solutions'}
              aria-haspopup="menu"
              onClick={() => toggleDesktopDropdown('solutions')}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 underline-offset-8 transition-colors cursor-pointer ${
                isActive('solutions')
                  ? 'text-[#0F1419] underline decoration-2 decoration-[#1D4ED8]'
                  : 'text-[#475467] hover:text-[#0F1419]'
              }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'solutions' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'solutions' && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-3 w-72 bg-white border border-[#E4E7EC] rounded-xl shadow-lg p-2 z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => go({ page: 'solutions' })}
                  className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F2F4F7] transition-colors cursor-pointer border-b border-[#E4E7EC] mb-1"
                >
                  <p className="text-sm font-semibold text-[#1D4ED8]">
                    All Solutions & Comparison
                  </p>
                  <p className="text-xs text-[#667085] mt-0.5">
                    Side-by-side rollout & billing overview
                  </p>
                </button>
                {SOLUTIONS.map((solution) => (
                  <button
                    key={solution.id}
                    type="button"
                    role="menuitem"
                    onClick={() =>
                      go({ page: 'solution-detail', solutionId: solution.id })
                    }
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F2F4F7] transition-colors cursor-pointer"
                  >
                    <p className="text-sm font-medium text-[#0F1419]">
                      <span className="font-mono text-xs text-[#667085] mr-1.5">
                        {solution.index}
                      </span>
                      {solution.title}
                    </p>
                    <p className="text-xs text-[#667085] mt-0.5 pl-6">
                      {solution.category}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => go({ page: 'case-studies' })}
            aria-current={isActive('case-studies') ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 underline-offset-8 transition-colors cursor-pointer ${
              isActive('case-studies')
                ? 'text-[#0F1419] underline decoration-2 decoration-[#1D4ED8]'
                : 'text-[#475467] hover:text-[#0F1419] hover:underline decoration-1'
            }`}
          >
            Case Studies
          </button>

          {/* About dropdown */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={openDropdown === 'about'}
              aria-haspopup="menu"
              onClick={() => toggleDesktopDropdown('about')}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 underline-offset-8 transition-colors cursor-pointer ${
                isActive('about')
                  ? 'text-[#0F1419] underline decoration-2 decoration-[#1D4ED8]'
                  : 'text-[#475467] hover:text-[#0F1419]'
              }`}
            >
              <span>About</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'about' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'about' && (
              <div
                role="menu"
                className="absolute right-0 top-full mt-3 w-60 bg-white border border-[#E4E7EC] rounded-xl shadow-lg p-2 z-50"
              >
                {ABOUT_DROPDOWN_ITEMS.map((item) => (
                  <button
                    key={item.section}
                    type="button"
                    role="menuitem"
                    onClick={() => go({ page: 'about', section: item.section })}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F2F4F7] transition-colors cursor-pointer"
                  >
                    <p className="text-sm font-medium text-[#0F1419]">
                      {item.label}
                    </p>
                    <p className="text-xs text-[#667085] mt-0.5">{item.detail}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => go({ page: 'contact' })}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentRoute.page === 'contact'
                ? 'bg-[#0F1419] text-white'
                : 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
            }`}
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E4E7EC] text-[#0F1419] bg-white hover:bg-[#F2F4F7] transition-colors shrink-0 cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation with collapsible dropdown sections */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#E4E7EC] bg-white px-4 sm:px-6 py-4 space-y-3 max-h-[calc(100vh-4rem)] overflow-y-auto shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            <button
              type="button"
              onClick={() => go({ page: 'home' })}
              aria-current={isActive('home') ? 'page' : undefined}
              className={`text-left text-base font-medium py-3 px-2.5 rounded-lg transition-colors cursor-pointer ${
                isActive('home')
                  ? 'text-[#1D4ED8] bg-[#1D4ED8]/[0.06]'
                  : 'text-[#0F1419] hover:bg-[#F2F4F7]'
              }`}
            >
              Home
            </button>

            {/* Mobile Solutions Dropdown */}
            <div className="border-y border-[#E4E7EC] py-1">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'solutions'}
                onClick={() => toggleMobileSection('solutions')}
                className={`w-full flex items-center justify-between text-left text-base font-medium py-2.5 px-2.5 rounded-lg transition-colors cursor-pointer ${
                  isActive('solutions') ? 'text-[#1D4ED8]' : 'text-[#0F1419]'
                }`}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#667085] transition-transform duration-150 ${
                    mobileExpanded === 'solutions' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileExpanded === 'solutions' && (
                <div className="mt-1 pl-3 pb-2 space-y-0.5">
                  <button
                    type="button"
                    onClick={() => go({ page: 'solutions' })}
                    className="w-full text-left text-sm font-medium text-[#1D4ED8] py-2 px-2.5 rounded-md hover:bg-[#F2F4F7] cursor-pointer"
                  >
                    All Solutions & Compare
                  </button>
                  {SOLUTIONS.map((solution) => (
                    <button
                      key={solution.id}
                      type="button"
                      onClick={() =>
                        go({ page: 'solution-detail', solutionId: solution.id })
                      }
                      className="w-full text-left text-sm text-[#475467] hover:text-[#0F1419] py-2 px-2.5 rounded-md hover:bg-[#F2F4F7] cursor-pointer"
                    >
                      <span className="font-mono text-xs text-[#667085] mr-1.5">
                        {solution.index}
                      </span>
                      {solution.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => go({ page: 'case-studies' })}
              aria-current={isActive('case-studies') ? 'page' : undefined}
              className={`text-left text-base font-medium py-3 px-2.5 rounded-lg transition-colors cursor-pointer ${
                isActive('case-studies')
                  ? 'text-[#1D4ED8] bg-[#1D4ED8]/[0.06]'
                  : 'text-[#0F1419] hover:bg-[#F2F4F7]'
              }`}
            >
              Case Studies
            </button>

            {/* Mobile About Dropdown */}
            <div className="border-t border-[#E4E7EC] pt-1">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'about'}
                onClick={() => toggleMobileSection('about')}
                className={`w-full flex items-center justify-between text-left text-base font-medium py-2.5 px-2.5 rounded-lg transition-colors cursor-pointer ${
                  isActive('about') ? 'text-[#1D4ED8]' : 'text-[#0F1419]'
                }`}
              >
                <span>About</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#667085] transition-transform duration-150 ${
                    mobileExpanded === 'about' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileExpanded === 'about' && (
                <div className="mt-1 pl-3 pb-1 space-y-0.5">
                  {ABOUT_DROPDOWN_ITEMS.map((item) => (
                    <button
                      key={item.section}
                      type="button"
                      onClick={() => go({ page: 'about', section: item.section })}
                      className="w-full text-left text-sm text-[#475467] hover:text-[#0F1419] py-2 px-2.5 rounded-md hover:bg-[#F2F4F7] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <button
            type="button"
            onClick={() => go({ page: 'contact' })}
            className="w-full py-3.5 px-4 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  );
}
