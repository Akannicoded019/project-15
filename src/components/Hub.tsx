import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Database,
  Github,
  Github as GithubIcon,
  Linkedin,
  Loader2,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { images } from '@/lib/images';
import { navigate, scrollToId } from '@/lib/router';
import { supabase, type PortfolioContact } from '@/lib/supabase';
import { useSubmit } from '@/lib/useSubmit';

const PROJECTS = [
  {
    path: '/pulse',
    n: '01',
    eyebrow: 'SaaS Platform',
    name: 'Pulse Analytics',
    tagline: 'Real-time product analytics with a live, database-backed dashboard.',
    role: 'Design & full-stack build',
    year: '2025',
    image: images.pulse.dashboard1,
    accent: '#10b981',
    accentSoft: 'rgba(16,185,129,0.12)',
    stack: 'React · Tailwind · Supabase',
  },
  {
    path: '/marcella',
    n: '02',
    eyebrow: 'Restaurant',
    name: 'Marcella',
    tagline: 'A seasonal fine-dining tasting menu with live reservations.',
    role: 'Design & full-stack build',
    year: '2025',
    image: images.marcella.hero,
    accent: '#d97706',
    accentSoft: 'rgba(217,119,6,0.12)',
    stack: 'React · Tailwind · Supabase',
  },
  {
    path: '/studio',
    n: '03',
    eyebrow: 'Creative Agency',
    name: 'Studio Vela',
    tagline: 'A bold agency site with a project-inquiry form that persists.',
    role: 'Design & full-stack build',
    year: '2025',
    image: images.studio.team1,
    accent: '#f43f5e',
    accentSoft: 'rgba(244,63,94,0.12)',
    stack: 'React · Tailwind · Supabase',
  },
  {
    path: '/form',
    n: '04',
    eyebrow: 'Architecture Studio',
    name: 'Form & Field',
    tagline: 'A minimalist architecture portfolio with a working enquiry form.',
    role: 'Design & full-stack build',
    year: '2025',
    image: images.form.hero,
    accent: '#a8a29e',
    accentSoft: 'rgba(168,162,158,0.14)',
    stack: 'React · Tailwind · Supabase',
  },
  {
    path: '/iron',
    n: '05',
    eyebrow: 'Strength Gym',
    name: 'Iron Doctrine',
    tagline: 'A strength-and-conditioning gym with live intro bookings.',
    role: 'Design & full-stack build',
    year: '2025',
    image: images.iron.hero,
    accent: '#f97316',
    accentSoft: 'rgba(249,115,22,0.14)',
    stack: 'React · Tailwind · Supabase',
  },
] as const;

const SERVICES = [
  { title: 'Full-stack development', body: 'End-to-end web apps in React, TypeScript, and Tailwind — front-end, back-end, and everything between.' },
  { title: 'Software engineering', body: 'Real databases, live dashboards, and APIs. Architecture built to scale, not just to demo.' },
  { title: 'Product design', body: 'Distinct, production-quality interfaces — not templates. Each product gets its own visual language.' },
  { title: 'Interaction & motion', body: 'Scroll reveals, hover states, and micro-interactions that make a product feel alive.' },
];

const PROCESS = [
  { n: '01', title: 'Discover', body: 'Understand the product, audience, and the one feeling the site should leave.' },
  { n: '02', title: 'Design', body: 'Type, color, layout, and motion — a complete system, not a coat of paint.' },
  { n: '03', title: 'Build', body: 'Production React with a real database. Forms that save, dashboards that read live data.' },
  { n: '04', title: 'Ship', body: 'Verified, type-checked, and ready to publish. No half-finished flows.' },
];

export function Hub() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <PortfolioNav />
      <PortfolioHero />
      <PortfolioMarquee />
      <PortfolioAbout />
      <PortfolioWork />
      <PortfolioServices />
      <PortfolioProcess />
      <PortfolioStats />
      <PortfolioContact />
      <PortfolioFooter />
    </div>
  );
}

function PortfolioNav() {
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
        scrolled ? 'border-b border-white/10 bg-neutral-950/85 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <button onClick={() => scrollToId('top')} className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-neutral-950">
            <span className="text-[14px] font-black tracking-tighter">AA</span>
          </div>
          <span className="text-sm font-semibold tracking-tight text-white/90">Akanni Abdul-baqi</span>
        </button>
        <nav className="hidden items-center gap-8 md:flex">
          {[
            { id: 'about', label: 'About' },
            { id: 'work', label: 'Work' },
            { id: 'services', label: 'Services' },
            { id: 'contact', label: 'Contact' },
          ].map((n) => (
            <button key={n.id} onClick={() => scrollToId(n.id)} className="text-sm font-medium text-white/60 transition-colors hover:text-white">
              {n.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => scrollToId('contact')}
          className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition-transform hover:scale-[1.04]"
        >
          Start a project
        </button>
      </div>
    </header>
  );
}

function PortfolioHero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(900px 500px at 78% -5%, rgba(16,185,129,0.12), transparent 60%), radial-gradient(700px 400px at 5% 25%, rgba(244,63,94,0.07), transparent 60%)',
        }}
      />
      <div className="container-x relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-6 flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.28em] text-emerald-400/90">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
                Always available for new work
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-[clamp(2.8rem,7.5vw,6rem)] font-semibold leading-[0.96] tracking-tight text-white">
                I design and build
                <br />
                <span className="text-white/45">software that works.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/60">
                I'm Akanni — a full-stack developer and software engineer
                building Omegax, a futuristic software company. This is a
                portfolio of five functional projects, each backed by a real
                database.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => scrollToId('work')}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-neutral-950 transition-transform hover:scale-[1.03]"
                >
                  View selected work
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => scrollToId('contact')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60"
                >
                  <Mail size={15} />
                  Get in touch
                </button>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-9 flex items-center gap-5 text-sm text-white/40">
                <a href="mailto:akannicoded019@gmail.com" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                  <Mail size={15} /> akannicoded019@gmail.com
                </a>
                <a href="https://github.com/Akannicoded019" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
                  <Github size={15} /> github/Akannicoded019
                </a>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={200}>
              <div className="relative mx-auto max-w-sm">
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-emerald-500/20 via-transparent to-rose-500/15 blur-2xl" />
                <SmartImage
                  src={images.portrait.hero}
                  alt="Portrait of Akanni Abdul-baqi Oluwaseyi"
                  ratio="aspect-[4/5]"
                  priority
                  className="relative rounded-3xl border border-white/10"
                />
                <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/15 bg-neutral-950/90 px-5 py-3 backdrop-blur-xl sm:block">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/40">Based in</div>
                  <div className="text-sm font-semibold text-white">Lagos, Nigeria</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function PortfolioMarquee() {
  const words = ['Full-stack', 'Software engineering', 'React', 'TypeScript', 'Supabase', 'Omegax', 'Motion', 'Real-time data'];
  const doubled = [...words, ...words];
  return (
    <section className="overflow-hidden border-y border-white/10 py-6">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {doubled.map((w, i) => (
          <span key={i} className="flex items-center gap-10 text-xl font-semibold tracking-tight text-white/70 sm:text-2xl">
            {w}
            <span className="text-emerald-400">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

function PortfolioAbout() {
  return (
    <section id="about" className="py-24 sm:py-32 scroll-mt-20">
      <div className="container-narrow">
        <Reveal>
          <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald-400">About</span>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-6 text-[clamp(1.5rem,3.2vw,2.25rem)] font-medium leading-[1.4] tracking-tight text-white">
            I'm a full-stack developer and software engineer building Omegax —
            a futuristic software company shaping what comes next. I care about
            products that feel considered down to the last interaction, and that
            actually function, not just look the part.
          </p>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/55">
            From Lagos, Nigeria, I design and ship complete web products: real
            forms that save, live dashboards that read from a real database, and
            end-to-end systems built to last. I work in React, TypeScript, and
            Tailwind, back features with Supabase when they need real data, and
            treat motion as part of the design — not decoration. Every project
            below is fully functional, backed by a live database, and ready to
            ship.
          </p>
        </Reveal>
        <Reveal delay={220}>
          <div className="mt-10 flex flex-wrap gap-2.5">
            {['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Node.js', 'Full-stack', 'Software architecture', 'Motion'].map((t) => (
              <span key={t} className="rounded-full border border-white/15 px-4 py-1.5 text-[12px] font-medium text-white/70">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PortfolioWork() {
  return (
    <section id="work" className="py-24 sm:py-32 scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald-400">Selected work</span>
              <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-tight tracking-tight text-white">
                Five functional projects
              </h2>
            </div>
            <span className="text-[12px] uppercase tracking-[0.18em] text-white/35">Each backed by a live database</span>
          </div>
        </Reveal>

        <LiveDataStrip />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.path} delay={i * 70}>
              <button
                onClick={() => navigate(p.path)}
                className="group relative block w-full overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 text-left transition-all duration-500 hover:border-white/25 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SmartImage src={p.image} alt={p.name} ratio="aspect-[16/10]" className="h-full w-full" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md" style={{ backgroundColor: p.accentSoft, color: p.accent }}>
                      {p.eyebrow}
                    </span>
                    <span className="rounded-full bg-neutral-950/60 px-2.5 py-1 text-[11px] font-medium text-white/70 backdrop-blur-md">
                      {p.n}
                    </span>
                  </div>
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:opacity-100">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
                <div className="flex flex-col gap-4 p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-white">{p.name}</h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-white/55">{p.tagline}</p>
                    </div>
                    <div className="mt-1 h-10 w-10 flex-none rounded-xl" style={{ backgroundColor: p.accent }} />
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-4 text-[11px] uppercase tracking-[0.16em] text-white/40">
                    <span>{p.role} · {p.year}</span>
                    <span className="font-semibold text-white/70 transition-colors group-hover:text-white">Open project →</span>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function LiveDataStrip() {
  const [counts, setCounts] = useState<Record<string, number | null>>({
    pulse_events: null,
    reservations: null,
    studio_inquiries: null,
    form_enquiries: null,
    iron_intros: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const tables = ['pulse_events', 'reservations', 'studio_inquiries', 'form_enquiries', 'iron_intros'];
      const results = await Promise.all(
        tables.map(async (t) => {
          const { count } = await supabase.from(t).select('*', { count: 'exact', head: true });
          return [t, count ?? 0] as const;
        })
      );
      if (!active) return;
      const next: Record<string, number | null> = {};
      for (const [t, c] of results) next[t] = c;
      setCounts(next);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const total = Object.values(counts).reduce<number>((s, c) => s + (c ?? 0), 0);
  const rows = [
    { label: 'Analytics events', value: counts.pulse_events, accent: '#10b981' },
    { label: 'Reservations', value: counts.reservations, accent: '#d4a857' },
    { label: 'Agency inquiries', value: counts.studio_inquiries, accent: '#f43f5e' },
    { label: 'Architecture enquiries', value: counts.form_enquiries, accent: '#a8a29e' },
    { label: 'Gym intros booked', value: counts.iron_intros, accent: '#f97316' },
  ];

  return (
    <div className="rounded-3xl border border-white/10 bg-neutral-900/60 p-6 sm:p-7">
      <div className="flex flex-wrap items-center gap-3 text-[12px] uppercase tracking-[0.22em] text-white/45">
        <Database size={15} className="text-emerald-400" />
        <span>Live database activity</span>
        {loading ? (
          <span className="flex items-center gap-1.5 normal-case tracking-normal text-white/40">
            <Loader2 size={12} className="animate-spin" /> reading from Supabase…
          </span>
        ) : (
          <span className="normal-case tracking-normal text-white/70">
            {total.toLocaleString()} records across five tables
          </span>
        )}
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {rows.map((r) => (
          <div key={r.label} className="rounded-xl border border-white/10 bg-neutral-950 p-4">
            <div className="flex items-baseline gap-2">
              <span className="text-[clamp(1.5rem,3vw,2rem)] font-semibold tabular-nums text-white">
                {r.value === null ? '—' : r.value.toLocaleString()}
              </span>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: r.accent }} />
            </div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.16em] text-white/45">{r.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PortfolioServices() {
  return (
    <section id="services" className="border-y border-white/10 bg-neutral-900/40 py-24 sm:py-32 scroll-mt-20">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald-400">Services</span>
            <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-tight tracking-tight text-white">
              What I do
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <div className="group h-full rounded-2xl border border-white/10 bg-neutral-950 p-7 transition-colors hover:border-white/25">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold tracking-tight text-white">{s.title}</h3>
                  <ArrowUpRight size={20} className="text-white/30 transition-colors group-hover:text-emerald-400" />
                </div>
                <p className="mt-3 text-base leading-relaxed text-white/55">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioProcess() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald-400">Process</span>
            <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-tight tracking-tight text-white">
              How I work
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.n} delay={i * 60}>
              <div className="h-full bg-neutral-950 p-7">
                <div className="text-3xl font-semibold text-emerald-400">{p.n}</div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioStats() {
  return (
    <section className="border-y border-white/10 bg-neutral-900/40 py-16">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {[
            { v: '24/7', l: 'Always available' },
            { v: '5', l: 'Database-backed apps shipped' },
            { v: '100%', l: 'Forms that actually save' },
            { v: 'Omegax', l: "The company I'm building" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 70}>
              <div>
                <div className="text-[clamp(2.5rem,5vw,4rem)] font-semibold tracking-tight text-white">{s.v}</div>
                <div className="mt-1 text-[12px] uppercase tracking-[0.18em] text-white/45">{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioContact() {
  const { state, error, submit, reset } = useSubmit<PortfolioContact>();
  const [form, setForm] = useState({ name: '', email: '', project_type: 'Web app', message: '' });
  const done = state === 'success';
  const projectTypes = ['Web app', 'Landing page', 'Brand identity', 'Dashboard', 'Other'];

  return (
    <section id="contact" className="py-24 sm:py-32 scroll-mt-20">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-emerald-400">Contact</span>
              <h2 className="mt-3 text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[0.98] tracking-tight text-white">
                Let's build
                <br />
                something that
                <br />
                actually works.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/55">
                I'm always available for new work — whether it's a product, a
                feature, or a full build for Omegax. Send a note and I'll reply
                fast.
              </p>
              <div className="mt-8 space-y-3 text-sm text-white/55">
                <a href="mailto:akannicoded019@gmail.com" className="flex items-center gap-2.5 transition-colors hover:text-white">
                  <Mail size={16} className="text-emerald-400" /> akannicoded019@gmail.com
                </a>
                <a href="https://github.com/Akannicoded019" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 transition-colors hover:text-white">
                  <GithubIcon size={16} className="text-emerald-400" /> github.com/Akannicoded019
                </a>
                <a href="https://www.linkedin.com/in/akanni-coded-bb1a90415" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 transition-colors hover:text-white">
                  <Linkedin size={16} className="text-emerald-400" /> linkedin.com/in/akanni-coded
                </a>
                <div className="flex items-center gap-2.5">
                  <Sparkles size={16} className="text-emerald-400" /> Lagos, Nigeria — always available
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-white/10 bg-neutral-900 p-7 sm:p-8">
              {done ? (
                <div className="flex flex-col items-center py-14 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <Send size={24} />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-white">Message sent</h3>
                  <p className="mt-2 max-w-xs text-base text-white/55">
                    Thanks, {form.name || 'there'}. I'll reply to {form.email || 'your inbox'} within two business days.
                  </p>
                  <button
                    onClick={() => reset()}
                    className="mt-6 text-sm font-semibold text-emerald-400 underline-offset-8 hover:underline"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await submit(async () => {
                      const { data, error } = await supabase
                        .from('portfolio_contacts')
                        .insert({
                          name: form.name,
                          email: form.email,
                          project_type: form.project_type,
                          message: form.message,
                        })
                        .single();
                      if (error) {
                        return { data: data as PortfolioContact | null, error: error.message };
                      }
                      try {
                        await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-contact-email`, {
                          method: 'POST',
                          headers: {
                            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
                            'Content-Type': 'application/json',
                          },
                          body: JSON.stringify({
                            name: form.name,
                            email: form.email,
                            project_type: form.project_type,
                            message: form.message,
                          }),
                        });
                      } catch {
                        // Email is best-effort; the message is already saved.
                      }
                      return { data: data as PortfolioContact | null, error: null };
                    });
                  }}
                  className="space-y-5"
                >
                  <h3 className="text-xl font-semibold text-white">Start a project</h3>
                  <ContactField label="Your name">
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="pf-input"
                      placeholder="Jane Doe"
                    />
                  </ContactField>
                  <ContactField label="Email">
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="pf-input"
                      placeholder="jane@company.com"
                    />
                  </ContactField>
                  <ContactField label="Project type">
                    <select
                      value={form.project_type}
                      onChange={(e) => setForm({ ...form, project_type: e.target.value })}
                      className="pf-input"
                    >
                      {projectTypes.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </ContactField>
                  <ContactField label="Tell me about it">
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="pf-input resize-none"
                      placeholder="A short note about the project, timeline, and budget range."
                    />
                  </ContactField>
                  {state === 'error' && (
                    <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-[13px] text-red-300">
                      {error ?? 'Could not send. Please try again.'}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={state === 'submitting'}
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-neutral-950 transition-transform hover:scale-[1.02] disabled:opacity-60"
                  >
                    {state === 'submitting' ? (
                      <><Loader2 size={16} className="animate-spin" /> Sending…</>
                    ) : (
                      <>Send message <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></>
                    )}
                  </button>
                  <p className="text-center text-[12px] uppercase tracking-[0.16em] text-white/35">
                    Saved to a real database — not a dead end
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`
        .pf-input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid rgba(255,255,255,0.12);
          background: #0a0a0a;
          padding: 0.8rem 1rem;
          font-size: 0.95rem;
          color: #fff;
          outline: none;
          transition: border-color 0.2s;
        }
        .pf-input::placeholder { color: rgba(255,255,255,0.3); }
        .pf-input:focus { border-color: #10b981; }
      `}</style>
    </section>
  );
}

function ContactField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-[0.18em] text-white/45">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function PortfolioFooter() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-neutral-950">
              <span className="text-[14px] font-black tracking-tighter">AA</span>
            </div>
            <span className="text-sm font-semibold tracking-tight text-white">Akanni Abdul-baqi · Omegax</span>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/45">
            <a href="mailto:akannicoded019@gmail.com" className="transition-colors hover:text-white">akannicoded019@gmail.com</a>
            <a href="https://github.com/Akannicoded019" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <GithubIcon size={15} /> github.com/Akannicoded019
            </a>
            <a href="https://www.linkedin.com/in/akanni-coded-bb1a90415" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Linkedin size={15} /> LinkedIn
            </a>
          </div>
        </div>
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-[12px] uppercase tracking-[0.18em] text-white/30 sm:flex-row">
          <span>© {new Date().getFullYear()} Akanni Abdul-baqi — Omegax</span>
          <span>Built in React · Backed by Supabase</span>
        </div>
      </div>
    </footer>
  );
}
