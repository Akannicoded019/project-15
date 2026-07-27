import { useEffect, useState } from 'react';

function currentRoute(): string {
  const raw = window.location.hash.replace(/^#/, '');
  const route = raw || '/';
  return route.startsWith('/') ? route : '/' + route;
}

export function useRoute(): string {
  const [route, setRoute] = useState<string>(() =>
    typeof window === 'undefined' ? '/' : currentRoute()
  );
  useEffect(() => {
    const onChange = () => setRoute(currentRoute());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export function navigate(path: string): void {
  const normalized = path.startsWith('/') ? path : '/' + path;
  if (currentRoute() === normalized) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = '#' + normalized;
}

export function scrollToId(id: string): void {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function useScrollTopOnRoute(): void {
  const route = useRoute();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);
}
