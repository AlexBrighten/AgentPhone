import { useCallback, useEffect, useState } from 'react';

export type AppRoute = '/' | '/geo-audit' | '/outbound-engine' | '/playbook';

const VALID_ROUTES = new Set<AppRoute>(['/', '/geo-audit', '/outbound-engine', '/playbook']);

const ROUTE_ALIASES: Record<string, AppRoute> = {
  '/geo': '/geo-audit',
  '/outbound': '/outbound-engine',
};

function normalizeRoute(pathname: string): AppRoute {
  const trimmed = pathname.replace(/\/+$/, '') || '/';
  if (trimmed in ROUTE_ALIASES) return ROUTE_ALIASES[trimmed];
  return VALID_ROUTES.has(trimmed as AppRoute) ? (trimmed as AppRoute) : '/';
}

export function useAppRouter() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window === 'undefined' ? '/' : normalizeRoute(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((target: AppRoute, hash?: string) => {
    const url = hash ? `${target}#${hash.replace(/^#/, '')}` : target;
    window.history.pushState({}, '', url);
    setRoute(target);

    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash.replace(/^#/, ''))?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { route, navigate };
}
