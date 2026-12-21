import { useEffect } from 'react';
import { navigateTo, useHashRoute, type Route } from './utils/router';
import { SOLUTIONS } from './data/solutionsData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { SolutionsPage } from './pages/SolutionsPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const SITE_NAME = 'Illimite Pvt Ltd';

function getPageTitle(route: Route): string {
  switch (route.page) {
    case 'home':
      return `${SITE_NAME} — Practical AI for Voice, Sales, and Documents`;
    case 'solutions':
      return `Solutions — ${SITE_NAME}`;
    case 'solution-detail': {
      const solution = SOLUTIONS.find((s) => s.id === route.solutionId);
      return solution ? `${solution.title} — ${SITE_NAME}` : `Solutions — ${SITE_NAME}`;
    }
    case 'case-studies':
      return `Case Studies — ${SITE_NAME}`;
    case 'about':
      return `About — ${SITE_NAME}`;
    case 'contact':
      return `Book Consultation — ${SITE_NAME}`;
  }
}

export default function App() {
  const route = useHashRoute();

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F1419] flex flex-col overflow-x-clip">
      <Navbar currentRoute={route} onNavigate={navigateTo} />

      <main className="flex-1">
        {route.page === 'home' && <HomePage onNavigate={navigateTo} />}
        {route.page === 'solutions' && <SolutionsPage onNavigate={navigateTo} />}
        {route.page === 'solution-detail' && (
          <SolutionDetailPage
            solutionId={route.solutionId}
            initialTab={route.tab}
            onNavigate={navigateTo}
          />
        )}
        {route.page === 'case-studies' && (
          <CaseStudiesPage onNavigate={navigateTo} />
        )}
        {route.page === 'about' && (
          <AboutPage initialSection={route.section} onNavigate={navigateTo} />
        )}
        {route.page === 'contact' && (
          <ContactPage preselected={route.preselected} />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
