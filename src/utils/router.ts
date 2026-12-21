import { useEffect, useState } from 'react';
import type { SolutionId } from '../data/solutionsData';

export type AboutSection = 'principles' | 'process' | 'team' | 'offices';
export type SolutionDetailTab = 'preview' | 'included';

export type Route =
  | { page: 'home' }
  | { page: 'solutions' }
  | { page: 'solution-detail'; solutionId: SolutionId; tab?: SolutionDetailTab }
  | { page: 'case-studies' }
  | { page: 'about'; section?: AboutSection }
  | { page: 'contact'; preselected?: SolutionId };

const VALID_SOLUTIONS: SolutionId[] = [
  'dubbing',
  'call-center',
  'sales-agent',
  'documents',
];

const VALID_ABOUT_SECTIONS: AboutSection[] = [
  'principles',
  'process',
  'team',
  'offices',
];

const VALID_DETAIL_TABS: SolutionDetailTab[] = ['preview', 'included'];

export function parseHashRoute(hash: string): Route {
  const cleaned = hash.replace(/^#/, '').split('?')[0].replace(/\/+$/, '') || '/';
  const queryPart = hash.includes('?') ? hash.split('?')[1] : '';
  const params = new URLSearchParams(queryPart);

  if (cleaned === '/' || cleaned === '') {
    return { page: 'home' };
  }
  if (cleaned === '/solutions') {
    return { page: 'solutions' };
  }
  if (cleaned.startsWith('/solutions/')) {
    const slug = cleaned.replace('/solutions/', '') as SolutionId;
    if (VALID_SOLUTIONS.includes(slug)) {
      const rawTab = params.get('tab') as SolutionDetailTab | null;
      if (rawTab && VALID_DETAIL_TABS.includes(rawTab)) {
        return { page: 'solution-detail', solutionId: slug, tab: rawTab };
      }
      return { page: 'solution-detail', solutionId: slug };
    }
    return { page: 'solutions' };
  }
  if (cleaned === '/case-studies') {
    return { page: 'case-studies' };
  }
  if (cleaned === '/about') {
    const rawSection = params.get('section') as AboutSection | null;
    if (rawSection && VALID_ABOUT_SECTIONS.includes(rawSection)) {
      return { page: 'about', section: rawSection };
    }
    return { page: 'about' };
  }
  if (cleaned === '/contact') {
    const rawSolution = params.get('solution') as SolutionId | null;
    if (rawSolution && VALID_SOLUTIONS.includes(rawSolution)) {
      return { page: 'contact', preselected: rawSolution };
    }
    return { page: 'contact' };
  }
  return { page: 'home' };
}

export function routeToHash(route: Route): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'solutions':
      return '#/solutions';
    case 'solution-detail':
      return route.tab
        ? `#/solutions/${route.solutionId}?tab=${route.tab}`
        : `#/solutions/${route.solutionId}`;
    case 'case-studies':
      return '#/case-studies';
    case 'about':
      return route.section ? `#/about?section=${route.section}` : '#/about';
    case 'contact':
      return route.preselected
        ? `#/contact?solution=${route.preselected}`
        : '#/contact';
  }
}

export function navigateTo(route: Route) {
  const nextHash = routeToHash(route);
  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : { page: 'home' }
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return route;
}
