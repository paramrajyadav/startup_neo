import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Route } from '../utils/router';

interface NavbarProps {
  currentRoute: Route;
  onNavigate: (route: Route) => void;
}

type NavPage = 'home' | 'solutions' | 'case-studies' | 'about';

const NAV_ITEMS: { label: string; page: NavPage }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Solutions', page: 'solutions' },
  { label: 'Case Studies', page: 'case-studies' },
  { label: 'About', page: 'about' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const isActive = (page: NavPage) => {
    if (page === 'solutions' && currentRoute.page === 'solution-detail') {
      return true;
    }
    return currentRoute.page === page;
  };

  const go = (route: Route) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-[#E4E7EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => go({ page: 'home' })}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0F1419] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Illimite Pvt Ltd
        </button>

        {/* Zone 2: 4 single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.page);
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => go({ page: item.page })}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 underline-offset-8 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#0F1419] underline decoration-2 decoration-[#1D4ED8]'
                    : 'text-[#475467] hover:text-[#0F1419] hover:underline decoration-1'
                }`}
              >
                {item.label}
              </button>
            );
          })}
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

      {menuOpen && (
        <div className="md:hidden border-t border-[#E4E7EC] bg-white px-4 sm:px-6 py-4 space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.page);
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => go({ page: item.page })}
                  aria-current={active ? 'page' : undefined}
                  className={`text-left text-base font-medium py-3 px-2 rounded-lg transition-colors cursor-pointer ${
                    active
                      ? 'text-[#1D4ED8] bg-[#1D4ED8]/[0.06]'
                      : 'text-[#0F1419] hover:text-[#1D4ED8] hover:bg-[#F2F4F7]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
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
