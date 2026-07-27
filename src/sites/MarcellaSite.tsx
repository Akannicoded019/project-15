import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Loader2,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { images } from '@/lib/images';
import { scrollToId } from '@/lib/router';
import { supabase, type Reservation } from '@/lib/supabase';
import { useSubmit } from '@/lib/useSubmit';

const NAV = [
  { id: 'menu', label: 'Menu' },
  { id: 'chef', label: 'The Chef' },
  { id: 'room', label: 'The Room' },
  { id: 'reserve', label: 'Reserve' },
];

const COURSES = [
  {
    course: 'First',
    name: 'Oyster, Sea Grape, Mignonette Pearls',
    desc: 'Duxbury oyster, finger lime, fermented sea grape, rice vinegar mignonette.',
    price: '24',
    image: images.marcella.appetizer,
  },
  {
    course: 'Second',
    name: 'Beet, Horseradish, Soured Cream',
    desc: 'Roasted golden beet, cured trout, fresh horseradish, buttermilk snow.',
    price: '28',
    image: images.marcella.plated1,
  },
  {
    course: 'Third',
    name: 'Hand-rolled Cavatelli, Brown Butter, Sage',
    desc: 'Semolina cavatelli, cultured butter, fried sage, aged parmesan, lemon.',
    price: '32',
    image: images.marcella.plated2,
  },
  {
    course: 'Fourth',
    name: 'Dry-aged Duck, Cherry, Endive',
    desc: 'Thirty-day duck breast, sour cherry, charred endive, juniper jus.',
    price: '46',
    image: images.marcella.tokyo1,
  },
  {
    course: 'Fifth',
    name: 'Chestnut, Black Truffle, Crème Fraîche',
    desc: 'Puddled chestnut cream, shaved winter truffle, brown butter shortbread.',
    price: '22',
    image: images.marcella.tokyo2,
  },
];

const PRESS = [
  {
    quote: 'The most quietly confident kitchen in the city. Marcella cooks like a whisper you cannot stop listening to.',
    source: 'The Eater',
    rating: 5,
  },
  {
    quote: 'A tasting menu with no wasted gesture. Every plate earns its place on the table.',
    source: 'Eater National',
    rating: 5,
  },
  {
    quote: 'Chef Rennard has built a room that feels like a secret you are lucky to be in on.',
    source: 'Condé Nast Traveler',
    rating: 5,
  },
];

const HOURS = [
  { day: 'Tuesday — Thursday', time: '5:30 — 10:00 pm' },
  { day: 'Friday — Saturday', time: '5:00 — 10:30 pm' },
  { day: 'Sunday', time: '5:00 — 9:30 pm' },
  { day: 'Monday', time: 'Closed' },
];

export function MarcellaSite() {
  return (
    <div className="min-h-screen bg-[#0c0a08] font-serif text-[#e8e2d6] antialiased">
      <MarcellaNav />
      <MarcellaHero />
      <MarcellaIntro />
      <MarcellaMenu />
      <MarcellaChef />
      <MarcellaRoom />
      <MarcellaPress />
      <MarcellaReserve />
      <MarcellaFooter />
    </div>
  );
}

function MarcellaNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0c0a08]/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <a href="#/marcella" className="flex flex-col leading-none">
          <span className="text-2xl font-medium tracking-[0.22em] text-[#e8e2d6]">MARCELLA</span>
          <span className="mt-1 text-[9px] font-sans uppercase tracking-[0.5em] text-[#a89a82]">
            Est. 2014
          </span>
        </a>
        <nav className="hidden items-center gap-9 md:flex">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollToId(n.id)}
              className="font-sans text-[12px] uppercase tracking-[0.24em] text-[#c4baa6] transition-colors hover:text-[#e8e2d6]"
            >
              {n.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollToId('reserve')}
            className="hidden rounded-full border border-[#a89a82]/40 px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.24em] text-[#e8e2d6] transition-colors hover:border-[#d4a857] hover:text-[#d4a857] sm:block"
          >
            Reserve a table
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden"
            aria-label="Menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-px w-6 bg-[#e8e2d6] transition-all ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-px w-6 bg-[#e8e2d6] transition-all ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-px w-6 bg-[#e8e2d6] transition-all ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </div>
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-[#a89a82]/20 bg-[#0c0a08] md:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => {
                  scrollToId(n.id);
                  setOpen(false);
                }}
                className="py-3 text-left font-sans text-sm uppercase tracking-[0.24em] text-[#c4baa6]"
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function MarcellaHero() {
  return (
    <section className="relative flex min-h-[100vh] items-end overflow-hidden">
      <SmartImage
        src={images.marcella.hero}
        alt="Marcella fine dining plated dish"
        priority
        className="absolute inset-0 h-full w-full"
        imgClassName="scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a08] via-[#0c0a08]/40 to-[#0c0a08]/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a08]/70 to-transparent" />
      <div className="container-x relative pb-20 pt-32">
        <Reveal>
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#d4a857]" />
              <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-[#d4a857]">
                A seasonal tasting menu
              </span>
            </div>
            <h1 className="text-[clamp(3rem,8vw,6.5rem)] font-medium leading-[0.95] tracking-tight text-[#f5efe2]">
              Marcella
            </h1>
            <p className="mt-6 max-w-md font-spectral text-xl leading-relaxed text-[#d8cfbf]">
              A twenty-eight-seat dining room where the menu changes with the
              harvest and the room changes with the light.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollToId('reserve')}
                className="group inline-flex items-center gap-3 rounded-full bg-[#d4a857] px-7 py-3.5 font-sans text-[12px] uppercase tracking-[0.24em] text-[#0c0a08] transition-transform hover:scale-[1.03]"
              >
                Reserve a table
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollToId('menu')}
                className="font-sans text-[12px] uppercase tracking-[0.24em] text-[#e8e2d6] underline-offset-8 transition-colors hover:text-[#d4a857] hover:underline"
              >
                View the menu
              </button>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="absolute bottom-8 right-8 hidden font-sans text-[10px] uppercase tracking-[0.3em] text-[#c4baa6]/60 lg:block">
        Scroll
      </div>
    </section>
  );
}

function MarcellaIntro() {
  return (
    <section className="border-y border-[#a89a82]/15 bg-[#0c0a08] py-24">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#d4a857]" />
              <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-[#d4a857]">
                The philosophy
              </span>
            </div>
            <p className="mt-6 font-spectral text-[clamp(1.5rem,3vw,2.25rem)] font-normal leading-[1.35] text-[#e8e2d6]">
              We cook the way the season dictates. Nothing on the plate is here
              for decoration; everything is here because it could not be left out.
              The menu is short on purpose. The room is quiet on purpose. We
              want you to taste the decisions.
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <div className="grid grid-cols-3 gap-6 border-l border-[#a89a82]/20 pl-8">
              {[
                { v: '11', l: 'Courses, by season' },
                { v: '28', l: 'Seats each evening' },
                { v: '1', l: 'Seating, 5:30pm' },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-serif text-4xl font-medium text-[#d4a857]">{s.v}</div>
                  <div className="mt-2 font-sans text-[11px] uppercase tracking-[0.2em] text-[#c4baa6]">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function MarcellaMenu() {
  return (
    <section id="menu" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#d4a857]" />
              <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-[#d4a857]">
                The current menu
              </span>
              <span className="h-px w-10 bg-[#d4a857]" />
            </div>
            <h2 className="mt-5 text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-tight text-[#f5efe2]">
              Winter Tasting
            </h2>
            <p className="mx-auto mt-4 max-w-md font-spectral text-lg text-[#c4baa6]">
              Eleven courses, served at a single seating. One hundred and ninety
              per guest; wine pairing, one hundred and ten.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-16 max-w-4xl space-y-4">
          {COURSES.map((c, i) => (
            <Reveal key={c.name} delay={i * 70}>
              <article className="group grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#a89a82]/15 bg-[#13100c] p-6 transition-colors hover:border-[#d4a857]/40 sm:grid-cols-[140px_1fr_auto]">
                <div className="aspect-[4/3] overflow-hidden rounded-lg">
                  <SmartImage
                    src={c.image}
                    alt={c.name}
                    ratio="aspect-[4/3]"
                    className="h-full w-full"
                  />
                </div>
                <div>
                  <div className="font-sans text-[10px] uppercase tracking-[0.3em] text-[#d4a857]">
                    {c.course}
                  </div>
                  <h3 className="mt-1.5 text-xl font-medium text-[#f5efe2] sm:text-2xl">{c.name}</h3>
                  <p className="mt-1.5 font-spectral text-sm leading-relaxed text-[#a89a82]">
                    {c.desc}
                  </p>
                </div>
                <div className="font-serif text-2xl font-medium text-[#d4a857] sm:text-3xl">
                  ${c.price}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-10 max-w-xl text-center font-spectral text-base italic text-[#a89a82]">
            Please share any allergies or dietary restrictions at the time of
            booking. We are happy to adapt.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function MarcellaChef() {
  return (
    <section id="chef" className="border-y border-[#a89a82]/15 bg-[#13100c] py-24 sm:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <SmartImage
                src={images.marcella.kitchen}
                alt="Chef at work in the Marcella kitchen"
                ratio="aspect-[4/5]"
                className="rounded-2xl"
              />
              <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-[#a89a82]/30 bg-[#0c0a08] px-6 py-4 sm:block">
                <div className="font-serif text-3xl text-[#d4a857]">10 yrs</div>
                <div className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#c4baa6]">
                  In this room
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#d4a857]" />
                <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-[#d4a857]">
                  The Chef
                </span>
              </div>
              <h2 className="mt-5 text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-tight text-[#f5efe2]">
                Lucien Rennard
              </h2>
              <p className="mt-5 font-spectral text-lg leading-relaxed text-[#d8cfbf]">
                Lucien cooked in the kitchens of Provence and Tokyo before
                opening Marcella in 2014. His cooking is shaped by restraint — by
                the conviction that a dish is finished when nothing more can be
                taken away.
              </p>
              <p className="mt-4 font-spectral text-lg leading-relaxed text-[#d8cfbf]">
                He has been a semifinalist for the James Beard Best Chef award
                three times, and was named one of Food &amp; Wine's Best New
                Chefs in 2017.
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {['James Beard Semifinalist', "Food & Wine Best New Chef", 'Michelin Guide'].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-[#a89a82]/30 px-4 py-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-[#c4baa6]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function MarcellaRoom() {
  const imgs = [images.marcella.table, images.marcella.waiter, images.marcella.woman, images.marcella.ambiance];
  return (
    <section id="room" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#d4a857]" />
              <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-[#d4a857]">
                The room
              </span>
            </div>
            <h2 className="mt-5 text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-tight text-[#f5efe2]">
              Twenty-eight seats, one seating
            </h2>
            <p className="mt-4 font-spectral text-lg leading-relaxed text-[#c4baa6]">
              Candle-lit, low-ceilinged, lined in walnut and brass. The dining
              room was built around the kitchen counter so every guest can see
              the line work.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {imgs.map((src, i) => (
            <Reveal key={src} delay={i * 80}>
              <SmartImage
                src={src}
                alt="Marcella dining room"
                ratio={i % 2 === 0 ? 'aspect-[3/4]' : 'aspect-[3/4]'}
                className="rounded-xl"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MarcellaPress() {
  return (
    <section className="border-y border-[#a89a82]/15 bg-[#13100c] py-24">
      <div className="container-x">
        <Reveal>
          <div className="mb-12 text-center">
            <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-[#d4a857]">
              What is said
            </span>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PRESS.map((p, i) => (
            <Reveal key={p.source} delay={i * 80}>
              <figure className="flex h-full flex-col">
                <div className="mb-4 flex gap-1 text-[#d4a857]">
                  {Array.from({ length: p.rating }).map((_, k) => (
                    <Star key={k} size={14} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="flex-1 font-spectral text-xl italic leading-relaxed text-[#e8e2d6]">
                  “{p.quote}”
                </blockquote>
                <figcaption className="mt-5 font-sans text-[11px] uppercase tracking-[0.24em] text-[#a89a82]">
                  — {p.source}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MarcellaReserve() {
  return (
    <section id="reserve" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#d4a857]" />
                <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-[#d4a857]">
                  Reserve
                </span>
              </div>
              <h2 className="mt-5 text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-tight text-[#f5efe2]">
                A seat at the counter
              </h2>
              <p className="mt-4 font-spectral text-lg leading-relaxed text-[#c4baa6]">
                We seat one service a night, Tuesday through Sunday. Bookings
                open four weeks in advance. For parties of six or more, please
                call us directly.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 flex-none text-[#d4a857]" />
                  <div>
                    <div className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#a89a82]">Address</div>
                    <div className="font-spectral text-base text-[#e8e2d6]">214 Ferry Street, the Warehouse District</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={18} className="mt-1 flex-none text-[#d4a857]" />
                  <div>
                    <div className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#a89a82]">Reservations</div>
                    <div className="font-spectral text-base text-[#e8e2d6]">(212) 555-0148</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={18} className="mt-1 flex-none text-[#d4a857]" />
                  <div className="w-full">
                    <div className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#a89a82]">Hours</div>
                    <div className="mt-1 space-y-1">
                      {HOURS.map((h) => (
                        <div key={h.day} className="flex justify-between font-spectral text-sm text-[#d8cfbf]">
                          <span>{h.day}</span>
                          <span className="text-[#a89a82]">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <UpcomingCount />
            <ReservationForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function UpcomingCount() {
  const [count, setCount] = useState<number | null>(null);
  const load = async () => {
    const today = new Date().toISOString().slice(0, 10);
    const { count: c } = await supabase
      .from('reservations')
      .select('*', { count: 'exact', head: true })
      .gte('party_date', today);
    setCount(c ?? 0);
  };
  useEffect(() => {
    load();
  }, []);
  return (
    <div className="mb-4 flex items-center gap-2 rounded-lg border border-[#d4a857]/25 bg-[#d4a857]/5 px-4 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-[#d4a857]">
      <Calendar size={14} />
      {count === null ? 'Checking availability…' : `${count} reservation${count === 1 ? '' : 's'} on the book`}
    </div>
  );
}

function ReservationForm() {
  const [form, setForm] = useState({ name: '', email: '', date: '', party: '2' });
  const { state, error, submit, reset } = useSubmit<Reservation>();
  const done = state === 'success';

  return (
    <div className="rounded-2xl border border-[#a89a82]/25 bg-[#13100c] p-8">
      {done ? (
        <div className="flex flex-col items-center py-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#d4a857]/15 text-[#d4a857]">
            <Calendar size={26} />
          </div>
          <h3 className="mt-5 text-2xl font-medium text-[#f5efe2]">Request received</h3>
          <p className="mt-2 max-w-xs font-spectral text-base text-[#c4baa6]">
            Thank you, {form.name || 'guest'}. We hold your table informally and
            will confirm by email within a few hours.
          </p>
          <button
            onClick={() => reset()}
            className="mt-6 font-sans text-[11px] uppercase tracking-[0.24em] text-[#d4a857] underline-offset-8 hover:underline"
          >
            Make another request
          </button>
        </div>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await submit(async () => {
              const { data, error } = await supabase
                .from('reservations')
                .insert({
                  name: form.name,
                  email: form.email,
                  party_date: form.date,
                  party_size: Number(form.party),
                })
                .single();
              return { data: data as Reservation | null, error: error ? error.message : null };
            });
          }}
          className="space-y-5"
        >
          <h3 className="text-xl font-medium text-[#f5efe2]">Request a table</h3>
          <Field label="Name">
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-[#a89a82]/25 bg-[#0c0a08] px-4 py-3 font-spectral text-base text-[#e8e2d6] outline-none transition-colors placeholder:text-[#6b6354] focus:border-[#d4a857]"
              placeholder="Your name"
            />
          </Field>
          <Field label="Email">
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg border border-[#a89a82]/25 bg-[#0c0a08] px-4 py-3 font-spectral text-base text-[#e8e2d6] outline-none transition-colors placeholder:text-[#6b6354] focus:border-[#d4a857]"
              placeholder="you@example.com"
            />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Date">
              <input
                required
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full rounded-lg border border-[#a89a82]/25 bg-[#0c0a08] px-4 py-3 font-spectral text-base text-[#e8e2d6] outline-none transition-colors focus:border-[#d4a857] [color-scheme:dark]"
              />
            </Field>
            <Field label="Party">
              <select
                value={form.party}
                onChange={(e) => setForm({ ...form, party: e.target.value })}
                className="w-full rounded-lg border border-[#a89a82]/25 bg-[#0c0a08] px-4 py-3 font-spectral text-base text-[#e8e2d6] outline-none transition-colors focus:border-[#d4a857]"
              >
                {['1', '2', '3', '4', '5', '6'].map((n) => (
                  <option key={n} value={n}>{n} {n === '1' ? 'guest' : 'guests'}</option>
                ))}
              </select>
            </Field>
          </div>
          {state === 'error' && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 font-sans text-[12px] text-red-300">
              {error ?? 'Could not submit. Please try again.'}
            </p>
          )}
          <button
            type="submit"
            disabled={state === 'submitting'}
            className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#d4a857] px-6 py-3.5 font-sans text-[12px] uppercase tracking-[0.24em] text-[#0c0a08] transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            {state === 'submitting' ? (
              <><Loader2 size={15} className="animate-spin" /> Sending…</>
            ) : (
              <>Request reservation <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></>
            )}
          </button>
          <p className="text-center font-sans text-[10px] uppercase tracking-[0.2em] text-[#6b6354]">
            We confirm by email within a few hours
          </p>
        </form>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#a89a82]">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function MarcellaFooter() {
  return (
    <footer className="border-t border-[#a89a82]/15 bg-[#0c0a08] py-12">
      <div className="container-x">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-medium tracking-[0.22em] text-[#e8e2d6]">MARCELLA</span>
            <span className="mt-1 font-sans text-[9px] uppercase tracking-[0.5em] text-[#a89a82]">
              Est. 2014
            </span>
          </div>
          <a
            href="#/marcella"
            className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.24em] text-[#c4baa6] transition-colors hover:text-[#d4a857]"
          >
            Reserve a table
            <ArrowUpRight size={13} />
          </a>
          <p className="font-spectral text-sm text-[#6b6354]">
            214 Ferry Street · the Warehouse District · (212) 555-0148
          </p>
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#4a4438]">
            © {new Date().getFullYear()} Marcella. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
