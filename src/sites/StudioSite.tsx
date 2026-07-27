import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { images } from '@/lib/images';
import { scrollToId } from '@/lib/router';
import { supabase, type StudioInquiry } from '@/lib/supabase';
import { useSubmit } from '@/lib/useSubmit';

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'studio', label: 'Studio' },
  { id: 'contact', label: 'Contact' },
];

const WORK = [
  {
    client: 'Halden',
    category: 'Brand identity',
    title: 'A hospitality group with six kitchens and one voice',
    image: images.studio.team1,
    span: 'lg:col-span-7',
    year: '2025',
  },
  {
    client: 'Field Notes Co.',
    category: 'Web + product',
    title: 'A notebook company that sells paper as an idea',
    image: images.studio.team2,
    span: 'lg:col-span-5',
    year: '2025',
  },
  {
    client: 'Orbit Labs',
    category: 'Naming + brand',
    title: 'A dev-tools startup named itself in a weekend',
    image: images.studio.team1,
    span: 'lg:col-span-5',
    year: '2024',
  },
  {
    client: 'Maison Vega',
    category: 'Brand refresh',
    title: 'A fashion house re-entered the conversation',
    image: images.studio.team2,
    span: 'lg:col-span-7',
    year: '2024',
  },
];

const SERVICES = [
  {
    n: '01',
    title: 'Brand strategy',
    items: ['Positioning', 'Naming', 'Messaging architecture', 'Voice & narrative'],
  },
  {
    n: '02',
    title: 'Visual identity',
    items: ['Logo systems', 'Typography', 'Color & motion', 'Brand guidelines'],
  },
  {
    n: '03',
    title: 'Digital product',
    items: ['Websites', 'Design systems', 'Webflow / React builds', 'Prototyping'],
  },
  {
    n: '04',
    title: 'Campaign',
    items: ['Art direction', 'Film & photography', 'Launch campaigns', 'Ongoing content'],
  },
];

const TEAM = [
  { name: 'Iris Calder', role: 'Founder, Creative Director', initials: 'IC' },
  { name: 'Devon Mehra', role: 'Executive Strategy Director', initials: 'DM' },
  { name: 'Sora Aoki', role: 'Design Director', initials: 'SA' },
  { name: 'Marcus Lindqvist', role: 'Director of Technology', initials: 'ML' },
  { name: 'Priya Nandakumar', role: 'Strategy Lead', initials: 'PN' },
  { name: 'Theo Bauer', role: 'Motion Director', initials: 'TB' },
];

const STATS = [
  { v: '11', l: 'Years in practice' },
  { v: '140+', l: 'Brands shaped' },
  { v: '9', l: 'Awards in 2025' },
  { v: '22', l: 'People in studio' },
];

export function StudioSite() {
  return (
    <div className="min-h-screen bg-[#0e0d0f] font-grotesk text-[#f4f1ec] antialiased">
      <StudioNav />
      <StudioHero />
      <StudioMarquee />
      <StudioWork />
      <StudioManifesto />
      <StudioServices />
      <StudioStats />
      <StudioTeam />
      <StudioContact />
      <StudioFooter />
    </div>
  );
}

function StudioNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0e0d0f]/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#/studio" className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f4f1ec] text-[#0e0d0f]">
            <span className="text-[13px] font-bold">v</span>
          </div>
          <span className="text-sm font-semibold tracking-tight">Studio Vela</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollToId(n.id)}
              className="text-sm font-medium text-[#b8b3aa] transition-colors hover:text-[#f4f1ec]"
            >
              {n.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => scrollToId('contact')}
          className="rounded-full bg-[#f4f1ec] px-4 py-2 text-sm font-semibold text-[#0e0d0f] transition-transform hover:scale-[1.04]"
        >
          Start a project
        </button>
      </div>
    </header>
  );
}

function StudioHero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-44 sm:pb-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(700px 400px at 85% 10%, rgba(244,63,94,0.18), transparent 60%), radial-gradient(600px 400px at 5% 80%, rgba(244,63,94,0.10), transparent 60%)',
        }}
      />
      <div className="container-x relative">
        <Reveal>
          <div className="mb-6 flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.28em] text-[#f43f5e]">
            <Sparkles size={14} />
            Independent design studio · Brooklyn / Lisbon
          </div>
        </Reveal>
        <Reveal delay={80}>
          <h1 className="max-w-5xl text-[clamp(2.8rem,8.5vw,7rem)] font-semibold leading-[0.92] tracking-tight text-[#f4f1ec]">
            We build brands
            <br />
            that refuse to be
            <span className="italic text-[#f43f5e]"> generic.</span>
          </h1>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#b8b3aa]">
            Studio Vela is an independent design studio working on brand
            identity, digital product, and campaign for companies that care
            about how they show up.
          </p>
        </Reveal>
        <Reveal delay={220}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              onClick={() => scrollToId('work')}
              className="group inline-flex items-center gap-2 rounded-full bg-[#f43f5e] px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.04]"
            >
              See selected work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToId('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-[#3a3740] px-6 py-3.5 text-sm font-semibold text-[#f4f1ec] transition-colors hover:border-[#f4f1ec]"
            >
              Start a project
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StudioMarquee() {
  const words = ['Brand identity', 'Digital product', 'Naming', 'Campaign', 'Art direction', 'Design systems', 'Motion', 'Strategy'];
  const doubled = [...words, ...words];
  return (
    <section className="overflow-hidden border-y border-[#262229] py-6">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {doubled.map((w, i) => (
          <span key={i} className="flex items-center gap-10 text-2xl font-semibold tracking-tight text-[#f4f1ec]/80">
            {w}
            <span className="text-[#f43f5e]">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

function StudioWork() {
  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#f43f5e]">
                Selected work
              </span>
              <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-tight tracking-tight">
                Recent projects
              </h2>
            </div>
            <span className="text-sm text-[#b8b3aa]">2024 — 2025</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {WORK.map((p, i) => (
            <Reveal key={p.client + i} delay={i * 80} className={p.span}>
              <article className="group relative overflow-hidden rounded-2xl border border-[#262229] bg-[#16141a]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SmartImage
                    src={p.image}
                    alt={p.title}
                    ratio="aspect-[16/10]"
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16141a] via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#0e0d0f]/70 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#f4f1ec] backdrop-blur-md">
                    {p.category}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 p-6">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-[#8a8590]">{p.client}</div>
                    <h3 className="mt-1 text-lg font-semibold leading-snug text-[#f4f1ec] sm:text-xl">
                      {p.title}
                    </h3>
                  </div>
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[#f43f5e] text-white opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudioManifesto() {
  return (
    <section className="border-y border-[#262229] bg-[#131116] py-24 sm:py-32">
      <div className="container-narrow">
        <Reveal>
          <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#f43f5e]">
            Manifesto
          </span>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-6 text-[clamp(1.5rem,3.5vw,2.5rem)] font-medium leading-[1.3] tracking-tight text-[#f4f1ec]">
            We believe a brand is a pattern of decisions, not a logo. The work
            is to find the decisions that matter — and make them visible,
            consistently, across every surface a person touches.
          </p>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#b8b3aa]">
            That means strategy before pixels, and pixels before polish. It
            means we say no to work we cannot do well. And it means we treat
            every project as if the brand has to outlive the campaign that
            launched it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function StudioServices() {
  return (
    <section id="services" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#f43f5e]">
              Services
            </span>
            <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-tight tracking-tight">
              What we do
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#262229] bg-[#262229] sm:grid-cols-2">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <div className="group h-full bg-[#0e0d0f] p-8 transition-colors hover:bg-[#16141a]">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-semibold text-[#f43f5e]">{s.n}</span>
                  <ArrowUpRight size={20} className="text-[#5a5560] transition-colors group-hover:text-[#f4f1ec]" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#f4f1ec]">{s.title}</h3>
                <ul className="mt-5 space-y-2">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-2.5 text-sm text-[#b8b3aa]">
                      <span className="h-1 w-1 rounded-full bg-[#f43f5e]" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudioStats() {
  return (
    <section className="border-y border-[#262229] bg-[#131116] py-16">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.l} delay={i * 70}>
              <div>
                <div className="text-[clamp(2.5rem,5vw,4rem)] font-semibold tracking-tight text-[#f4f1ec]">
                  {s.v}
                </div>
                <div className="mt-1 text-[12px] uppercase tracking-[0.18em] text-[#8a8590]">
                  {s.l}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudioTeam() {
  return (
    <section id="studio" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#f43f5e]">
              Studio
            </span>
            <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-tight tracking-tight">
              The people
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#b8b3aa]">
              A team of twenty-two across Brooklyn and Lisbon. We keep the studio
              small on purpose.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 50}>
              <div className="group">
                <div className="flex aspect-square items-center justify-center rounded-2xl border border-[#262229] bg-[#16141a] text-2xl font-semibold text-[#5a5560] transition-all duration-500 group-hover:border-[#f43f5e] group-hover:bg-[#f43f5e] group-hover:text-white">
                  {m.initials}
                </div>
                <div className="mt-3 text-sm font-semibold text-[#f4f1ec]">{m.name}</div>
                <div className="mt-0.5 text-[11px] uppercase tracking-wider text-[#8a8590]">{m.role}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudioContact() {
  const { state, error, submit, reset } = useSubmit<StudioInquiry>();
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const done = state === 'success';
  return (
    <section id="contact" className="border-t border-[#262229] bg-[#131116] py-24 sm:py-32 scroll-mt-20">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#f43f5e]">
                Contact
              </span>
              <h2 className="mt-3 text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[0.98] tracking-tight text-[#f4f1ec]">
                Tell us what
                <br />
                you are building.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[#b8b3aa]">
                We take on a handful of new engagements each quarter. If you have
                a project in mind, send a note — we read every one.
              </p>
              <div className="mt-8 space-y-2 text-sm text-[#b8b3aa]">
                <div>hello@studiovela.co</div>
                <div>Brooklyn · Lisbon</div>
                <div>New business: Iris Calder</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-2xl border border-[#262229] bg-[#0e0d0f] p-8">
              {done ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f43f5e] text-white">
                    <ArrowUpRight size={26} />
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-[#f4f1ec]">Note received</h3>
                  <p className="mt-2 max-w-xs text-base text-[#b8b3aa]">
                    Thanks, {form.name || 'there'}. Iris will be in touch within two business days.
                  </p>
                  <button
                    onClick={() => reset()}
                    className="mt-6 text-sm font-semibold text-[#f43f5e] underline-offset-8 hover:underline"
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
                        .from('studio_inquiries')
                        .insert({
                          name: form.name,
                          email: form.email,
                          company: form.company || null,
                          message: form.message,
                        })
                        .single();
                      return { data: data as StudioInquiry | null, error: error ? error.message : null };
                    });
                  }}
                  className="space-y-5"
                >
                  <CField label="Your name">
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="c-input"
                      placeholder="Jane Doe"
                    />
                  </CField>
                  <CField label="Email">
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="c-input"
                      placeholder="jane@company.com"
                    />
                  </CField>
                  <CField label="Company">
                    <input
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="c-input"
                      placeholder="Acme"
                    />
                  </CField>
                  <CField label="What are you building?">
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="c-input resize-none"
                      placeholder="A short note about the project, timing, and budget range."
                    />
                  </CField>
                  {state === 'error' && (
                    <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-[12px] text-red-300">
                      {error ?? 'Could not send. Please try again.'}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={state === 'submitting'}
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#f43f5e] px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-60"
                  >
                    {state === 'submitting' ? (
                      <><Loader2 size={16} className="animate-spin" /> Sending…</>
                    ) : (
                      <>Send note <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`
        .c-input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid #262229;
          background: #16141a;
          padding: 0.75rem 1rem;
          font-size: 0.95rem;
          color: #f4f1ec;
          outline: none;
          transition: border-color 0.2s;
        }
        .c-input::placeholder { color: #5a5560; }
        .c-input:focus { border-color: #f43f5e; }
      `}</style>
    </section>
  );
}

function CField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-[0.18em] text-[#8a8590]">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function StudioFooter() {
  return (
    <footer className="py-12">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 border-t border-[#262229] pt-10 md:flex-row md:items-center">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f4f1ec] text-[#0e0d0f]">
              <span className="text-[13px] font-bold">v</span>
            </div>
            <span className="text-sm font-semibold tracking-tight">Studio Vela</span>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-[#8a8590]">
            {['Instagram', 'LinkedIn', 'Are.na', 'Dribbble'].map((s) => (
              <a key={s} href="#/studio" className="transition-colors hover:text-[#f4f1ec]">{s}</a>
            ))}
          </div>
          <p className="text-[12px] text-[#5a5560]">© {new Date().getFullYear()} Studio Vela LLC</p>
        </div>
      </div>
    </footer>
  );
}
