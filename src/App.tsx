import { Suspense, useEffect } from 'react';
import { useRoute, useScrollTopOnRoute } from '@/lib/router';
import { Hub } from '@/components/Hub';
import { SiteSwitcher } from '@/components/SiteSwitcher';
import { PulseSite } from '@/sites/PulseSite';
import { MarcellaSite } from '@/sites/MarcellaSite';
import { StudioSite } from '@/sites/StudioSite';
import { FormSite } from '@/sites/FormSite';
import { IronSite } from '@/sites/IronSite';

const SITES = ['/pulse', '/marcella', '/studio', '/form', '/iron'] as const;

function SiteBoundary({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-fade-in">
      <Suspense fallback={<div className="min-h-screen bg-white" />}>{children}</Suspense>
    </div>
  );
}

export default function App() {
  const route = useRoute();
  useScrollTopOnRoute();

  // Normalize: only consider the top-level segment so intra-site hash anchors
  // (e.g. #/marcella) don't remount the site.
  const top = '/' + (route.split('/')[1] ?? '');

  // Set the document title per site.
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Akanni Abdul-baqi — Full-Stack Developer & Software Engineer',
      '/pulse': 'Pulse — Real-time Product Analytics · Akanni Abdul-baqi',
      '/marcella': 'Marcella — Fine Dining · Akanni Abdul-baqi',
      '/studio': 'Studio Vela — Creative Agency · Akanni Abdul-baqi',
      '/form': 'Form & Field — Architecture Studio · Akanni Abdul-baqi',
      '/iron': 'Iron Doctrine — Strength & Conditioning · Akanni Abdul-baqi',
    };
    document.title = titles[top] ?? 'Akanni Abdul-baqi · Omegax';
  }, [top]);

  const onSite = (SITES as readonly string[]).includes(top);

  let body: React.ReactNode;
  switch (top) {
    case '/pulse':
      body = <PulseSite />;
      break;
    case '/marcella':
      body = <MarcellaSite />;
      break;
    case '/studio':
      body = <StudioSite />;
      break;
    case '/form':
      body = <FormSite />;
      break;
    case '/iron':
      body = <IronSite />;
      break;
    default:
      body = <Hub />;
  }

  return (
    <>
      <SiteBoundary>{body}</SiteBoundary>
      {onSite && <SiteSwitcher active={top} />}
    </>
  );
}
