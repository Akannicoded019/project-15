import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Dumbbell,
  Flame,
  Instagram,
  Loader2,
  MapPin,
  MoveRight,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { images } from '@/lib/images';
import { scrollToId } from '@/lib/router';
import { supabase, type IronIntro } from '@/lib/supabase';
import { useSubmit } from '@/lib/useSubmit';

const NAV = [
  { id: 'doctrine', label: 'Doctrine' },
  { id: 'programs', label: 'Programs' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'join', label: 'Join' },
];

const PILLARS = [
  { n: '01', title: 'Intent over volume', body: 'We train for a purpose. Every set has a reason. We do not chase fatigue for its own sake.' },
  { n: '02', title: 'Strength is a skill', body: 'The barbell is practice. We coach technique relentlessly because load without control is just noise.' },
  { n: '03', title: 'Earn the weight', body: 'Progression is earned, not gifted. We add weight when you can prove you own the last one.' },
  { n: '04', title: 'Show up', body: 'The program only works if you do. We build athletes who are consistent before they are impressive.' },
];

const PROGRAMS = [
  {
    name: 'Foundations',
    price: 149,
    cadence: '/mo',
    tagline: 'Learn the lifts. Build the base.',
    featured: false,
    features: [
      '3 coached sessions / week',
      'Small-group instruction (max 6)',
      'Squat, press, deadlift technique',
      'Movement assessment',
      'Access to open gym hours',
    ],
  },
  {
    name: 'Competitor',
    price: 229,
    cadence: '/mo',
    tagline: 'For athletes chasing a total.',
    featured: true,
    features: [
      '4 coached sessions / week',
      'Personalized periodized program',
      '1-on-1 check-in monthly',
      'Meet-day prep & handling',
      'Full open gym access',
      'Nutrition guidance',
    ],
  },
  {
    name: 'Private',
    price: 89,
    cadence: '/session',
    tagline: 'One athlete, one coach.',
    featured: false,
    features: [
      '60-minute 1-on-1 sessions',
      'Fully individualized programming',
      'Technique deep-dive',
      'Recovery & mobility plan',
      'Flexible scheduling',
    ],
  },
];

const SCHEDULE = [
  { day: 'Mon', classes: [{ t: '6:00a', n: 'Squat focus' }, { t: '12:00p', n: 'Press focus' }, { t: '6:00p', n: 'Deadlift focus' }] },
  { day: 'Tue', classes: [{ t: '6:00a', n: 'Conditioning' }, { t: '6:00p', n: 'Open gym' }] },
  { day: 'Wed', classes: [{ t: '6:00a', n: 'Press focus' }, { t: '12:00p', n: 'Squat focus' }, { t: '6:00p', n: 'Deadlift focus' }] },
  { day: 'Thu', classes: [{ t: '6:00a', n: 'Conditioning' }, { t: '6:00p', n: 'Open gym' }] },
  { day: 'Fri', classes: [{ t: '6:00a', n: 'Squat focus' }, { t: '12:00p', n: 'Press focus' }, { t: '6:00p', n: 'Deadlift focus' }] },
  { day: 'Sat', classes: [{ t: '9:00a', n: 'Open gym' }, { t: '11:00a', n: 'Skills clinic' }] },
  { day: 'Sun', classes: [{ t: '10:00a', n: 'Open gym' }] },
];

const STATS = [
  { v: '2,400', l: 'PRs set on the platform' },
  { v: '14', l: 'Coaches on the floor' },
  { v: '6', l: 'Lifters per class, max' },
  { v: '2011', l: 'On the same block since' },
];

export function IronSite() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sans text-[#e7e5e4] antialiased">
      <IronNav />
      <IronHero />
      <IronDoctrine />
      <IronPrograms />
      <IronSchedule />
      <IronStats />
      <IronJoin />
      <IronFooter />
    </div>
  );
}

function IronNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#/iron" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#f97316] text-black">
            <Dumbbell size={18} strokeWidth={2.6} />
          </div>
          <span className="font-oswald text-lg font-medium uppercase tracking-[0.18em] text-white">
            Iron Doctrine
          </span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollToId(n.id)}
              className="font-oswald text-[13px] font-medium uppercase tracking-[0.16em] text-neutral-400 transition-colors hover:text-white"
            >
              {n.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => scrollToId('join')}
          className="rounded-sm bg-[#f97316] px-4 py-2 font-oswald text-[13px] font-semibold uppercase tracking-[0.16em] text-black transition-transform hover:scale-[1.04]"
        >
          Join the block
        </button>
      </div>
    </header>
  );
}

function IronHero() {
  return (
    <section className="relative flex min-h-[100vh] items-center overflow-hidden">
      <SmartImage
        src={images.iron.hero}
        alt="Barbell training at Iron Doctrine"
        priority
        className="absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/40" />
      <div className="container-x relative py-24">
        <Reveal>
          <div className="flex items-center gap-2">
            <Flame size={16} className="text-[#f97316]" />
            <span className="font-oswald text-[12px] font-medium uppercase tracking-[0.3em] text-[#f97316]">
              Strength &amp; Conditioning · Brooklyn
            </span>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-6 max-w-4xl font-oswald text-[clamp(3.5rem,11vw,9rem)] font-semibold uppercase leading-[0.88] tracking-tight text-white">
            Train intent,
            <br />
            not <span className="text-[#f97316]">aesthetics.</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-neutral-300">
            A strength-and-conditioning gym built around the barbell. No mirrors,
            no music, no nonsense — just coached, progressive training for
            athletes who want to get measurably stronger.
          </p>
        </Reveal>
        <Reveal delay={280}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              onClick={() => scrollToId('join')}
              className="group inline-flex items-center gap-3 rounded-sm bg-[#f97316] px-7 py-4 font-oswald text-[14px] font-semibold uppercase tracking-[0.2em] text-black transition-transform hover:scale-[1.03]"
            >
              Book a free intro session
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollToId('doctrine')}
              className="font-oswald text-[13px] font-medium uppercase tracking-[0.2em] text-neutral-300 underline-offset-8 transition-colors hover:text-white hover:underline"
            >
              Read the doctrine
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function IronDoctrine() {
  return (
    <section id="doctrine" className="border-y border-white/10 py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <span className="font-oswald text-[12px] font-medium uppercase tracking-[0.3em] text-[#f97316]">
              The doctrine
            </span>
            <h2 className="mt-4 font-oswald text-[clamp(2.5rem,6vw,4.5rem)] font-semibold uppercase leading-[0.95] tracking-tight text-white">
              Four things we
              <br />
              will not compromise
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2">
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 70}>
              <div className="group h-full bg-[#0a0a0a] p-8 transition-colors hover:bg-[#141414]">
                <div className="flex items-baseline justify-between">
                  <span className="font-oswald text-5xl font-semibold text-[#f97316]">{p.n}</span>
                  <MoveRight size={22} className="text-neutral-700 transition-colors group-hover:text-[#f97316]" />
                </div>
                <h3 className="mt-6 font-oswald text-2xl font-medium uppercase tracking-tight text-white">
                  {p.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-neutral-400">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function IronPrograms() {
  return (
    <section id="programs" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <span className="font-oswald text-[12px] font-medium uppercase tracking-[0.3em] text-[#f97316]">
              Programs
            </span>
            <h2 className="mt-4 font-oswald text-[clamp(2.5rem,6vw,4.5rem)] font-semibold uppercase leading-[0.95] tracking-tight text-white">
              Pick your line
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROGRAMS.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <div
                className={`relative flex h-full flex-col rounded-sm border p-7 transition-all ${
                  p.featured
                    ? 'border-[#f97316] bg-[#1a130c]'
                    : 'border-white/10 bg-[#111111]'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-sm bg-[#f97316] px-3 py-1 font-oswald text-[11px] font-bold uppercase tracking-[0.16em] text-black">
                    Most joined
                  </span>
                )}
                <div className="font-oswald text-2xl font-semibold uppercase tracking-tight text-white">
                  {p.name}
                </div>
                <p className="mt-1 text-sm text-neutral-400">{p.tagline}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="font-oswald text-5xl font-semibold text-white">${p.price}</span>
                  <span className="mb-1.5 text-sm text-neutral-500">{p.cadence}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-neutral-300">
                      <Check size={16} className="mt-0.5 flex-none text-[#f97316]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => scrollToId('join')}
                  className={`mt-7 w-full rounded-sm px-5 py-3 font-oswald text-[13px] font-semibold uppercase tracking-[0.18em] transition-all ${
                    p.featured
                      ? 'bg-[#f97316] text-black hover:scale-[1.02]'
                      : 'border border-white/20 text-white hover:border-[#f97316] hover:text-[#f97316]'
                  }`}
                >
                  Join {p.name}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function IronSchedule() {
  return (
    <section id="schedule" className="border-y border-white/10 bg-[#111111] py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-oswald text-[12px] font-medium uppercase tracking-[0.3em] text-[#f97316]">
                Weekly schedule
              </span>
              <h2 className="mt-4 font-oswald text-[clamp(2.5rem,6vw,4.5rem)] font-semibold uppercase leading-[0.95] tracking-tight text-white">
                On the floor
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-400">
              <Clock size={16} className="text-[#f97316]" />
              All sessions coached · 60 min
            </div>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {SCHEDULE.map((d, i) => (
            <Reveal key={d.day} delay={i * 50}>
              <div className="rounded-sm border border-white/10 bg-[#0a0a0a] p-4">
                <div className="font-oswald text-sm font-semibold uppercase tracking-[0.2em] text-[#f97316]">
                  {d.day}
                </div>
                <div className="mt-4 space-y-3">
                  {d.classes.map((c) => (
                    <div key={c.t} className="border-l-2 border-white/10 pl-3">
                      <div className="font-oswald text-sm font-medium text-white">{c.t}</div>
                      <div className="text-[12px] text-neutral-400">{c.n}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function IronStats() {
  return (
    <section className="py-20">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.l} delay={i * 60}>
              <div className="border-l-2 border-[#f97316] pl-5">
                <div className="font-oswald text-[clamp(2.5rem,5vw,4rem)] font-semibold uppercase tracking-tight text-white">
                  {s.v}
                </div>
                <div className="mt-1 text-sm uppercase tracking-[0.14em] text-neutral-500">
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

function IronJoin() {
  const { state, error, submit, reset } = useSubmit<IronIntro>();
  const [form, setForm] = useState({ name: '', email: '', phone: '', goal: 'Get stronger' });
  const done = state === 'success';
  const goals = ['Get stronger', 'Learn the lifts', 'Compete in powerlifting', 'General conditioning'];
  return (
    <section id="join" className="py-24 sm:py-32 scroll-mt-20">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="font-oswald text-[12px] font-medium uppercase tracking-[0.3em] text-[#f97316]">
                Join
              </span>
              <h2 className="mt-4 font-oswald text-[clamp(2.5rem,6vw,4.5rem)] font-semibold uppercase leading-[0.92] tracking-tight text-white">
                Claim your
                <br />
                free intro
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-400">
                One free 60-minute session with a coach. We assess your lifts,
                talk goals, and show you the floor. No pressure, no sales pitch.
              </p>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3 text-neutral-300">
                  <MapPin size={18} className="mt-0.5 flex-none text-[#f97316]" />
                  <div>
                    <div className="font-oswald text-sm uppercase tracking-[0.16em] text-white">The block</div>
                    <div>248 Frost Street, Brooklyn NY 11222</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-neutral-300">
                  <Clock size={18} className="mt-0.5 flex-none text-[#f97316]" />
                  <div>
                    <div className="font-oswald text-sm uppercase tracking-[0.16em] text-white">Hours</div>
                    <div>Mon — Fri · 5:30a – 8:00p</div>
                    <div>Sat — Sun · 8:00a – 2:00p</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {[images.iron.floor, images.iron.barbell, images.iron.pushup].map((src) => (
                  <SmartImage key={src} src={src} alt="Iron Doctrine" ratio="aspect-square" className="rounded-sm" />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-sm border border-white/10 bg-[#111111] p-8">
              {done ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-[#f97316] text-black">
                    <Check size={28} strokeWidth={3} />
                  </div>
                  <h3 className="mt-5 font-oswald text-2xl font-semibold uppercase text-white">You are in</h3>
                  <p className="mt-2 max-w-xs text-base text-neutral-400">
                    We will text you within a day to lock in your intro session,
                    {form.name ? ` ${form.name}.` : ' athlete.'} See you on the floor.
                  </p>
                  <button
                    onClick={() => reset()}
                    className="mt-6 font-oswald text-[13px] uppercase tracking-[0.18em] text-[#f97316] underline-offset-8 hover:underline"
                  >
                    Book another
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    await submit(async () => {
                      const { data, error } = await supabase
                        .from('iron_intros')
                        .insert({
                          name: form.name,
                          email: form.email,
                          phone: form.phone || null,
                          goal: form.goal,
                        })
                        .single();
                      return { data: data as IronIntro | null, error: error ? error.message : null };
                    });
                  }}
                  className="space-y-5"
                >
                  <h3 className="font-oswald text-xl font-semibold uppercase text-white">Free intro session</h3>
                  <IField label="Name">
                    <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="i-input" placeholder="Your name" />
                  </IField>
                  <IField label="Email">
                    <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="i-input" placeholder="you@example.com" />
                  </IField>
                  <IField label="Phone">
                    <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="i-input" placeholder="(212) 555-0100" />
                  </IField>
                  <IField label="Goal">
                    <select value={form.goal} onChange={(e) => setForm({ ...form, goal: e.target.value })} className="i-input">
                      {goals.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </IField>
                  {state === 'error' && (
                    <p className="rounded-sm border border-red-500/30 bg-red-500/10 px-3 py-2 text-[12px] text-red-300">
                      {error ?? 'Could not book. Please try again.'}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={state === 'submitting'}
                    className="group flex w-full items-center justify-center gap-2 rounded-sm bg-[#f97316] px-6 py-3.5 font-oswald text-[14px] font-semibold uppercase tracking-[0.2em] text-black transition-transform hover:scale-[1.02] disabled:opacity-60"
                  >
                    {state === 'submitting' ? (
                      <><Loader2 size={16} className="animate-spin" /> Booking…</>
                    ) : (
                      <>Claim intro session <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></>
                    )}
                  </button>
                  <p className="text-center text-[12px] uppercase tracking-[0.16em] text-neutral-600">
                    No card. No commitment.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`
        .i-input {
          width: 100%;
          border-radius: 0.125rem;
          border: 1px solid #262626;
          background: #0a0a0a;
          padding: 0.7rem 0.9rem;
          font-size: 0.95rem;
          color: #e7e5e4;
          outline: none;
          transition: border-color 0.2s;
        }
        .i-input::placeholder { color: #525252; }
        .i-input:focus { border-color: #f97316; }
      `}</style>
    </section>
  );
}

function IField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-oswald text-[11px] uppercase tracking-[0.2em] text-neutral-400">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function IronFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0a0a0a] py-12">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-8 md:flex-row">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#f97316] text-black">
              <Dumbbell size={18} strokeWidth={2.6} />
            </div>
            <span className="font-oswald text-lg font-medium uppercase tracking-[0.18em] text-white">
              Iron Doctrine
            </span>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-neutral-500">
            <span>248 Frost Street, Brooklyn</span>
            <span>(212) 555-0144</span>
            <a href="#/iron" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Instagram size={15} /> @irondoctrine
            </a>
          </div>
        </div>
        <p className="mt-6 text-[12px] uppercase tracking-[0.18em] text-neutral-600">
          © {new Date().getFullYear()} Iron Doctrine S&amp;C · Brooklyn, NY
        </p>
      </div>
    </footer>
  );
}
