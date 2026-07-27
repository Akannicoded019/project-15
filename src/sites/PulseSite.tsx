import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Gauge,
  Layers,
  LineChart as LineChartIcon,
  Plug,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { images } from '@/lib/images';
import { scrollToId } from '@/lib/router';
import { supabase, type PulseEvent } from '@/lib/supabase';
import { useSubmit } from '@/lib/useSubmit';

const NAV = [
  { id: 'product', label: 'Product' },
  { id: 'features', label: 'Features' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'customers', label: 'Customers' },
];

const LOGOS = ['Nimbus', 'Quanta', 'Northwind', 'Lumen', 'Tessera', 'Vela', 'Orbit', 'Helix'];

const FEATURES = [
  { icon: BarChart3, title: 'Real-time dashboards', body: 'Sub-second event streams rendered as live charts. No refresh buttons, no polling artifacts — just the truth, as it happens.' },
  { icon: Workflow, title: 'Funnels & cohorts', body: 'Build multi-step funnels and cohort retention in a click. Slice by any property without writing a single line of SQL.' },
  { icon: Plug, title: '50+ integrations', body: 'Segment, Stripe, Snowflake, Postgres, Kafka, and SDKs for every major platform. Pipe data in, pipe insights out.' },
  { icon: ShieldCheck, title: 'SOC 2 & GDPR ready', body: 'Row-level access controls, audit logs, EU data residency, and PII hashing baked in from day one.' },
  { icon: Zap, title: 'Sub-second queries', body: 'A columnar query engine returns aggregations over billions of rows in under 800ms, even on the free tier.' },
  { icon: Users, title: 'Collaboration built in', body: 'Share dashboards with a link, comment inline on any chart, and let stakeholders explore without breaking the model.' },
];

const TIERS = [
  { name: 'Starter', price: 0, cadence: '/mo', blurb: 'For side projects and first datasets.', features: ['1M events / mo', '3 seats', '30-day retention', 'Community support'], cta: 'Start free', featured: false },
  { name: 'Growth', price: 89, cadence: '/mo', blurb: 'For teams shipping product weekly.', features: ['25M events / mo', '10 seats', '12-month retention', 'Funnels & cohorts', 'Priority support'], cta: 'Start 14-day trial', featured: true },
  { name: 'Scale', price: 349, cadence: '/mo', blurb: 'For data-heavy products at scale.', features: ['200M events / mo', 'Unlimited seats', 'Unlimited retention', 'SSO & audit logs', 'Dedicated CSM'], cta: 'Talk to sales', featured: false },
];

const TESTIMONIALS = [
  { quote: 'We replaced three tools with Pulse. Our whole product team opens it before standup — that was never true of our old analytics.', name: 'Dana Okonkwo', role: 'VP Product, Nimbus' },
  { quote: 'The query speed is absurd. I can answer a board question in the meeting instead of promising a follow-up email.', name: 'Henry Vasquez', role: 'Head of Data, Quanta' },
  { quote: 'Setup took an afternoon. Funnels that used to need a data ticket are now a drag-and-drop. It quietly changed how we work.', name: 'Mei Tanaka', role: 'Growth Lead, Lumen' },
];

type DashboardData = {
  totalEvents: number;
  activeUsers: number;
  sessions: number;
  revenue: number;
  spark: number[];
  sources: { name: string; count: number; pct: number }[];
};

export function PulseSite() {
  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900 antialiased">
      <PulseNav />
      <PulseHero />
      <PulseLogos />
      <PulseProductPreview />
      <PulseFeatures />
      <PulseStats />
      <PulseCustomers />
      <PulsePricing />
      <PulseCTA />
      <PulseFooter />
    </div>
  );
}

function PulseNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-neutral-200/80 bg-white/85 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#/pulse" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-white">
            <Activity size={18} strokeWidth={2.4} />
          </div>
          <span className="text-base font-semibold tracking-tight">Pulse</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => scrollToId(n.id)} className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900">
              {n.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button className="hidden rounded-lg px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 sm:block">Sign in</button>
          <button onClick={() => scrollToId('pricing')} className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-neutral-700">
            Get started
          </button>
        </div>
      </div>
    </header>
  );
}

function PulseHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-white pt-32 pb-20 sm:pt-40">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(16,185,129,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.07) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 75%)',
        }}
      />
      <div className="container-x relative">
        <Reveal>
          <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-[12px] font-medium text-emerald-700 shadow-sm">
            <Sparkles size={13} /> Live demo — your events write to a real database <ArrowRight size={13} />
          </div>
        </Reveal>
        <Reveal delay={60}>
          <h1 className="mx-auto max-w-4xl text-center text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-tight text-neutral-900">
            Product analytics that
            <br />
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">actually feel alive</span>
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className="mx-auto mt-6 max-w-xl text-center text-lg leading-relaxed text-neutral-600">
            Real-time dashboards, funnels, and cohorts over real events — log one below and watch the dashboard update instantly.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button onClick={() => scrollToId('dashboard')} className="group inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-neutral-900/10 transition-all hover:scale-[1.03] hover:bg-neutral-700">
              Open the live dashboard
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button onClick={() => scrollToId('product')} className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-6 py-3.5 text-sm font-semibold text-neutral-800 transition-all hover:border-neutral-400">
              <ChevronDown size={16} /> See it in action
            </button>
          </div>
        </Reveal>
        <Reveal delay={260}>
          <div id="dashboard" className="mx-auto mt-14 max-w-5xl scroll-mt-24">
            <LiveDashboard />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Live dashboard — reads real pulse_events from Supabase and recomputes on
// every new event logged through the EventLogger below.
// ---------------------------------------------------------------------------
function LiveDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bump, setBump] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const since = new Date(Date.now() - 21 * 86400_000).toISOString();
      const { data: rows, error: e } = await supabase
        .from('pulse_events')
        .select('event_name, source, value, created_at')
        .gte('created_at', since)
        .order('created_at', { ascending: true });
      if (e) throw e;
      const events = (rows ?? []) as PulseEvent[];
      setData(aggregate(events));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load analytics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, bump]);

  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl shadow-neutral-900/10 ring-1 ring-neutral-900/5">
      <div className="flex items-center gap-2 border-b border-neutral-200 bg-neutral-50 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-neutral-300" />
        <span className="h-3 w-3 rounded-full bg-neutral-300" />
        <span className="h-3 w-3 rounded-full bg-neutral-300" />
        <div className="ml-3 flex items-center gap-2 rounded-md bg-white px-3 py-1 text-[11px] text-neutral-400 ring-1 ring-neutral-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          app.pulse.io / dashboard
        </div>
        <div className="ml-auto flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse-soft" />
          Live
        </div>
      </div>

      <div className="grid grid-cols-12">
        <aside className="col-span-3 hidden border-r border-neutral-200 bg-neutral-50/60 p-4 lg:block">
          <div className="space-y-1">
            {['Overview', 'Funnels', 'Cohorts', 'Live', 'Reports'].map((item, i) => (
              <div key={item} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] ${i === 0 ? 'bg-emerald-100 font-semibold text-emerald-800' : 'text-neutral-500'}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? 'bg-emerald-500' : 'bg-neutral-300'}`} />
                {item}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-lg border border-neutral-200 bg-white p-3">
            <div className="text-[10px] uppercase tracking-wider text-neutral-400">Workspace</div>
            <div className="mt-1 text-[13px] font-semibold">Nimbus Cloud</div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
              <div className="h-full rounded-full bg-emerald-500 transition-all duration-700" style={{ width: `${data ? Math.min(100, (data.totalEvents / 250) * 100) : 0}%` }} />
            </div>
            <div className="mt-1.5 text-[10px] text-neutral-400">{data ? data.totalEvents.toLocaleString() : '…'} / 250 events</div>
          </div>
        </aside>

        <div className="col-span-12 p-5 lg:col-span-9">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-semibold">Product overview</div>
              <div className="text-[11px] text-neutral-400">Last 21 days · live data</div>
            </div>
            <EventLogger onLogged={() => setBump((b) => b + 1)} />
          </div>

          {error ? (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          ) : loading && !data ? (
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-24 animate-pulse rounded-xl border border-neutral-200 bg-neutral-100" />
              ))}
            </div>
          ) : data ? (
            <>
              <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                <Kpi label="Events logged" value={data.totalEvents.toLocaleString()} delta="live" />
                <Kpi label="Active users" value={data.activeUsers.toLocaleString()} delta="unique" />
                <Kpi label="Sessions" value={data.sessions.toLocaleString()} delta="last 21d" />
                <Kpi label="Revenue" value={`$${data.revenue.toLocaleString()}`} delta="sum" />
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
                <div className="rounded-xl border border-neutral-200 bg-white p-4 lg:col-span-2">
                  <div className="flex items-center gap-2 text-[12px] font-semibold">
                    <LineChartIcon size={14} className="text-emerald-600" />
                    Events per day
                  </div>
                  <Sparkline points={data.spark} className="mt-3" />
                </div>
                <div className="rounded-xl border border-neutral-200 bg-white p-4">
                  <div className="text-[12px] font-semibold">Top sources</div>
                  <div className="mt-3 space-y-2.5">
                    {data.sources.map((s) => (
                      <div key={s.name}>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="capitalize text-neutral-600">{s.name}</span>
                          <span className="font-semibold">{s.pct}%</span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700" style={{ width: `${s.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function aggregate(events: PulseEvent[]): DashboardData {
  const totalEvents = events.length;
  // active users ~ unique-ish: count of signup + session_start events
  const activeUsers = events.filter((e) => e.event_name === 'signup' || e.event_name === 'session_start').length;
  const sessions = events.filter((e) => e.event_name === 'session_start').length;
  const revenue = events.reduce((sum, e) => sum + (Number(e.value) || 0), 0);

  // events per day over the last 21 days
  const dayBuckets = new Array(21).fill(0) as number[];
  const now = Date.now();
  for (const e of events) {
    const dayIdx = 20 - Math.floor((now - new Date(e.created_at).getTime()) / 86400_000);
    if (dayIdx >= 0 && dayIdx < 21) dayBuckets[dayIdx] += 1;
  }

  // source breakdown
  const sourceCounts: Record<string, number> = {};
  for (const e of events) sourceCounts[e.source] = (sourceCounts[e.source] ?? 0) + 1;
  const order = ['organic', 'direct', 'referral', 'paid'];
  const sources = order
    .map((name) => ({ name, count: sourceCounts[name] ?? 0, pct: totalEvents ? Math.round(((sourceCounts[name] ?? 0) / totalEvents) * 100) : 0 }))
    .sort((a, b) => b.count - a.count);

  return { totalEvents, activeUsers, sessions, revenue, spark: dayBuckets, sources };
}

function Kpi({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-3">
      <div className="text-[10px] uppercase tracking-wider text-neutral-400">{label}</div>
      <div className="mt-1 text-xl font-semibold tracking-tight">{value}</div>
      <div className="text-[11px] font-semibold text-emerald-600">{delta}</div>
    </div>
  );
}

function Sparkline({ points, className = '' }: { points: number[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(620);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const cw = entries[0].contentRect.width;
      setW(Math.max(220, cw));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const h = 160;
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const span = Math.max(max - min, 1);
  const step = w / Math.max(points.length - 1, 1);
  const scaleY = (v: number) => h - 16 - ((v - min) / span) * (h - 32);
  const coords = points.map((v, i) => [i * step, scaleY(v)] as const);
  const path = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  const area = `${path} L ${w} ${h} L 0 ${h} Z`;
  return (
    <div ref={ref} className={className}>
      <svg width={w} height={h} className="block" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sparkfill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(16,185,129,0.28)" />
            <stop offset="100%" stopColor="rgba(16,185,129,0)" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#sparkfill)" />
        <path d={path} fill="none" stroke="#10b981" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        {coords.slice(-1).map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill="#10b981" />
        ))}
      </svg>
    </div>
  );
}

// Inline event logger — visitors submit a real event and the dashboard updates.
function EventLogger({ onLogged }: { onLogged: () => void }) {
  const [name, setName] = useState('page_view');
  const [source, setSource] = useState('organic');
  const { state, submit, reset } = useSubmit<PulseEvent>();
  const done = state === 'success';

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await submit(async () => {
          const { data, error } = await supabase
            .from('pulse_events')
            .insert({ event_name: name, source, value: name === 'purchase' ? 25 : name === 'signup' ? 1 : 0 })
            .single();
          return { data: data as PulseEvent | null, error: error ? error.message : null };
        });
        if (state !== 'error') onLogged();
      }}
      className="flex flex-wrap items-center gap-2"
    >
      <select value={name} onChange={(e) => setName(e.target.value)} disabled={state === 'submitting' || done} className="rounded-lg border border-neutral-300 bg-white px-2.5 py-2 text-[12px] font-medium text-neutral-800 outline-none focus:border-emerald-500">
        {['page_view', 'session_start', 'signup', 'purchase', 'feature_used'].map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <select value={source} onChange={(e) => setSource(e.target.value)} disabled={state === 'submitting' || done} className="rounded-lg border border-neutral-300 bg-white px-2.5 py-2 text-[12px] font-medium capitalize text-neutral-800 outline-none focus:border-emerald-500">
        {['organic', 'direct', 'referral', 'paid'].map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      {done ? (
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-100 px-3 py-2 text-[12px] font-semibold text-emerald-700">
          <Check size={14} /> Logged — dashboard updated
          <button type="button" onClick={() => reset()} className="ml-1 underline">again</button>
        </span>
      ) : (
        <button
          type="submit"
          disabled={state === 'submitting'}
          className="rounded-lg bg-emerald-600 px-3.5 py-2 text-[12px] font-semibold text-white transition-all hover:scale-[1.03] disabled:opacity-60"
        >
          {state === 'submitting' ? 'Logging…' : 'Log event →'}
        </button>
      )}
      {state === 'error' && (
        <span className="text-[11px] text-red-600">Failed — try again</span>
      )}
    </form>
  );
}

function PulseLogos() {
  return (
    <section className="border-y border-neutral-200 bg-neutral-50/60 py-10">
      <div className="container-x">
        <p className="text-center text-[12px] font-medium uppercase tracking-[0.22em] text-neutral-400">Trusted by data teams at fast-moving companies</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
          {LOGOS.map((l) => (
            <span key={l} className="text-lg font-semibold tracking-tight text-neutral-500">{l}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function PulseProductPreview() {
  return (
    <section id="product" className="py-24 sm:py-32 scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald-600">The product</span>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight">One workspace for every product question</h2>
            <p className="mt-4 text-lg leading-relaxed text-neutral-600">From the first event to the board deck — Pulse keeps the whole team looking at the same numbers, in real time.</p>
          </div>
        </Reveal>
        <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-2 text-emerald-600"><Gauge size={20} /><span className="text-[12px] font-semibold uppercase tracking-[0.2em]">Real-time</span></div>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">See events the moment they happen</h3>
              <p className="mt-3 text-base leading-relaxed text-neutral-600">A streaming engine ingests events and renders them to live charts in under a second. No more "is this data from yesterday?"</p>
              <ul className="mt-5 space-y-2.5">
                {['Live user count, no refresh', 'Anomaly alerts on any metric', 'Replay any moment in time'].map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-sm text-neutral-700"><Check size={16} className="text-emerald-600" />{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="order-1 lg:order-2">
              <SmartImage src={images.pulse.dashboard1} alt="Pulse analytics dashboard" ratio="aspect-[4/3]" className="rounded-2xl border border-neutral-200 shadow-xl shadow-neutral-900/10" />
            </div>
          </Reveal>
        </div>
        <div className="mt-20 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <SmartImage src={images.pulse.dashboard2} alt="Funnels and cohorts in Pulse" ratio="aspect-[4/3]" className="rounded-2xl border border-neutral-200 shadow-xl shadow-neutral-900/10" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <div className="flex items-center gap-2 text-emerald-600"><Layers size={20} /><span className="text-[12px] font-semibold uppercase tracking-[0.2em]">Funnels & cohorts</span></div>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Understand the journey, not just the count</h3>
              <p className="mt-3 text-base leading-relaxed text-neutral-600">Build multi-step funnels, then cohort users by any property — signup source, plan, device — without touching SQL.</p>
              <ul className="mt-5 space-y-2.5">
                {['Drag-and-drop funnel builder', 'Retention by week, month, or custom bucket', 'Slice anything by any user property'].map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-sm text-neutral-700"><Check size={16} className="text-emerald-600" />{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PulseFeatures() {
  return (
    <section id="features" className="border-y border-neutral-200 bg-neutral-50/60 py-24 sm:py-32 scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald-600">Features</span>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight">Everything a product team needs</h2>
          </div>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="group h-full rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-900/5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                  <f.icon size={20} />
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PulseStats() {
  return (
    <section className="py-20">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-200 lg:grid-cols-4">
          {[
            { value: '2.4B', label: 'Events ingested daily' },
            { value: '780ms', label: 'Median query latency' },
            { value: '99.98%', label: 'Uptime, last 90 days' },
            { value: '8,400+', label: 'Teams on Pulse' },
          ].map((s) => (
            <div key={s.label} className="bg-white p-7 text-center">
              <div className="text-[clamp(1.75rem,4vw,2.5rem)] font-semibold tracking-tight text-neutral-900">{s.value}</div>
              <div className="mt-1 text-[12px] uppercase tracking-[0.16em] text-neutral-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PulseCustomers() {
  return (
    <section id="customers" className="py-24 sm:py-32 scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald-600">Customers</span>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight">Teams don't go back to the old tools</h2>
          </div>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-7">
                <div className="mb-4 flex gap-0.5 text-emerald-500">{Array.from({ length: 5 }).map((_, k) => (<span key={k} className="text-base">★</span>))}</div>
                <blockquote className="flex-1 text-base leading-relaxed text-neutral-700">"{t.quote}"</blockquote>
                <figcaption className="mt-5 border-t border-neutral-100 pt-4">
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-[12px] text-neutral-500">{t.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PulsePricing() {
  const [annual, setAnnual] = useState(true);
  return (
    <section id="pricing" className="border-t border-neutral-200 bg-neutral-50/60 py-24 sm:py-32 scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald-600">Pricing</span>
            <h2 className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-tight tracking-tight">Simple, usage-based pricing</h2>
            <div className="mt-6 inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-white p-1">
              <button onClick={() => setAnnual(false)} className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${!annual ? 'bg-neutral-900 text-white' : 'text-neutral-600'}`}>Monthly</button>
              <button onClick={() => setAnnual(true)} className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${annual ? 'bg-neutral-900 text-white' : 'text-neutral-600'}`}>Annual <span className="text-emerald-500">-20%</span></button>
            </div>
          </div>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TIERS.map((tier, i) => {
            const price = annual ? Math.round(tier.price * 0.8) : tier.price;
            return (
              <Reveal key={tier.name} delay={i * 80}>
                <div className={`relative flex h-full flex-col rounded-3xl border p-7 transition-all ${tier.featured ? 'border-neutral-900 bg-neutral-900 text-white shadow-2xl shadow-neutral-900/20 lg:-translate-y-3' : 'border-neutral-200 bg-white text-neutral-900'}`}>
                  {tier.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Most popular</span>}
                  <div className="text-sm font-semibold uppercase tracking-wider opacity-70">{tier.name}</div>
                  <div className="mt-3 flex items-end gap-1">
                    <span className="text-[clamp(2.25rem,5vw,3rem)] font-semibold tracking-tight">${price}</span>
                    <span className="mb-1 text-sm opacity-60">{tier.cadence}</span>
                  </div>
                  <p className={`mt-2 text-sm ${tier.featured ? 'text-white/70' : 'text-neutral-500'}`}>{tier.blurb}</p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-sm">
                        <Check size={16} className={tier.featured ? 'text-emerald-400' : 'text-emerald-600'} />{feat}
                      </li>
                    ))}
                  </ul>
                  <button className={`mt-7 w-full rounded-xl px-5 py-3 text-sm font-semibold transition-all ${tier.featured ? 'bg-white text-neutral-900 hover:bg-neutral-200' : 'bg-neutral-900 text-white hover:bg-neutral-700'}`}>{tier.cta}</button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PulseCTA() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-neutral-900 px-8 py-16 text-center text-white sm:px-16">
            <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: 'radial-gradient(600px 300px at 80% 20%, rgba(16,185,129,0.4), transparent 60%), radial-gradient(500px 300px at 10% 90%, rgba(20,184,166,0.25), transparent 60%)' }} />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-tight tracking-tight">Start seeing your product in real time</h2>
              <p className="mx-auto mt-4 max-w-md text-base text-white/70">Free forever for 1M events a month. No credit card. Set up in under ten minutes.</p>
              <button className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-neutral-900 transition-transform hover:scale-[1.03]">Create free account <ArrowRight size={16} /></button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PulseFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white py-12">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-white"><Activity size={18} strokeWidth={2.4} /></div>
              <span className="text-base font-semibold tracking-tight">Pulse</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-neutral-500">Real-time product analytics for teams that ship.</p>
          </div>
          {[
            { head: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },
            { head: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
            { head: 'Legal', links: ['Privacy', 'Terms', 'Security', 'DPA'] },
          ].map((col) => (
            <div key={col.head}>
              <div className="text-[12px] font-semibold uppercase tracking-wider text-neutral-400">{col.head}</div>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l}><a href="#/pulse" className="text-sm text-neutral-600 transition-colors hover:text-neutral-900">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-neutral-200 pt-6 text-[12px] text-neutral-400 sm:flex-row">
          <span>© {new Date().getFullYear()} Pulse Analytics, Inc.</span>
          <span>SOC 2 Type II · GDPR · ISO 27001</span>
        </div>
      </div>
    </footer>
  );
}
