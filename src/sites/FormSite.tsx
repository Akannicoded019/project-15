import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Loader2 } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SmartImage } from '@/components/SmartImage';
import { images } from '@/lib/images';
import { scrollToId } from '@/lib/router';
import { supabase, type FormEnquiry } from '@/lib/supabase';
import { useSubmit } from '@/lib/useSubmit';

const NAV = [
  { id: 'projects', label: 'Projects' },
  { id: 'practice', label: 'Practice' },
  { id: 'studio', label: 'Studio' },
  { id: 'contact', label: 'Contact' },
];

const PROJECTS = [
  {
    n: '01',
    name: 'House on the Ridge',
    place: 'Hudson Valley, NY',
    year: '2025',
    typology: 'Private residence',
    image: images.form.hero,
    blurb:
      'A long, low house set into a wooded ridge, organized around a single corridor of light that runs the length of the plan.',
  },
  {
    n: '02',
    name: 'Concrete Pavilion',
    place: 'Ottawa, ON',
    year: '2024',
    typology: 'Cultural pavilion',
    image: images.form.concrete,
    blurb:
      'A public pavilion in board-formed concrete, framed by two planes that open to the river and the city beyond.',
  },
  {
    n: '03',
    name: 'Apartment 04',
    place: 'New York, NY',
    year: '2024',
    typology: 'Interior',
    image: images.form.living1,
    blurb:
      'The gut renovation of a loft in a former industrial building, retaining the structure and stripping everything else back.',
  },
  {
    n: '04',
    name: 'The Long Room',
    place: 'Lahore, PK',
    year: '2023',
    typology: 'Residence',
    image: images.form.living2,
    blurb:
      'A house organized around a single double-height living volume, with a clerestory that draws southern light deep into the plan.',
  },
];

const RECOGNITION = [
  { award: 'AIA Honor Award', year: '2025' },
  { award: 'Dezeen Awards, Longlist', year: '2025' },
  { award: 'Architectural Record Record Houses', year: '2024' },
  { award: 'World Architecture Festival, Shortlist', year: '2024' },
];

export function FormSite() {
  return (
    <div className="min-h-screen bg-[#f5f3ef] font-spectral text-[#1a1814] antialiased">
      <FormNav />
      <FormHero />
      <FormIndex />
      <FormPractice />
      <FormProjectGallery />
      <FormRecognition />
      <FormStudio />
      <FormContact />
      <FormFooter />
    </div>
  );
}

function FormNav() {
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
        scrolled ? 'bg-[#f5f3ef]/90 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#/form" className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-sm border border-[#1a1814]">
            <span className="text-[12px] font-sans font-bold tracking-tight">F</span>
          </div>
          <span className="font-sans text-sm font-semibold tracking-[0.16em] uppercase">Form &amp; Field</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollToId(n.id)}
              className="font-sans text-[12px] uppercase tracking-[0.18em] text-[#5c5650] transition-colors hover:text-[#1a1814]"
            >
              {n.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => scrollToId('contact')}
          className="font-sans text-[12px] uppercase tracking-[0.18em] text-[#1a1814] underline-offset-8 transition-colors hover:text-[#8a7d6a] hover:underline"
        >
          Enquire
        </button>
      </div>
    </header>
  );
}

function FormHero() {
  return (
    <section className="relative min-h-[100vh] overflow-hidden">
      <SmartImage
        src={images.form.hero}
        alt="Concrete architecture interior"
        priority
        className="absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1814]/40 via-transparent to-[#1a1814]/25" />
      <div className="container-x relative flex min-h-[100vh] flex-col justify-end pb-20 pt-32">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-white/70" />
            <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-white/85">
              Architecture studio
            </span>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.8rem,7vw,6rem)] font-medium leading-[0.98] tracking-tight text-white">
            Architecture shaped
            <br />
            by light, material,
            <br />
            and site.
          </h1>
        </Reveal>
        <Reveal delay={220}>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/75">
            Form &amp; Field is a small architecture studio working on
            residences, pavilions, and interiors where the idea is built into
            the structure.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function FormIndex() {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="mb-10 flex items-end justify-between border-b border-[#1a1814]/15 pb-5">
            <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#5c5650]">
              Project index
            </span>
            <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#5c5650]">
              2023 — 2025
            </span>
          </div>
        </Reveal>
        <div className="divide-y divide-[#1a1814]/12">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 50}>
              <article className="group grid grid-cols-12 items-center gap-4 py-7 transition-colors">
                <span className="col-span-2 font-sans text-sm text-[#8a7d6a] sm:col-span-1">{p.n}</span>
                <div className="col-span-10 sm:col-span-4">
                  <h3 className="text-2xl font-medium leading-tight transition-colors group-hover:text-[#8a7d6a] sm:text-3xl">
                    {p.name}
                  </h3>
                </div>
                <div className="col-span-6 hidden font-sans text-[12px] uppercase tracking-[0.16em] text-[#5c5650] sm:col-span-2 sm:block">
                  {p.typology}
                </div>
                <div className="col-span-4 hidden text-sm text-[#5c5650] sm:col-span-3 sm:block">{p.place}</div>
                <div className="col-span-4 hidden text-right font-sans text-sm text-[#8a7d6a] sm:col-span-1 sm:block">
                  {p.year}
                </div>
                <div className="col-span-2 hidden justify-end sm:col-span-1 sm:flex">
                  <ArrowUpRight size={18} className="text-[#8a7d6a] transition-all group-hover:translate-x-1 group-hover:text-[#1a1814]" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FormPractice() {
  return (
    <section id="practice" className="border-y border-[#1a1814]/12 bg-[#efece6] py-24 sm:py-32">
      <div className="container-narrow">
        <Reveal>
          <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#8a7d6a]">
            Practice
          </span>
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-6 text-[clamp(1.5rem,3.2vw,2.25rem)] font-medium leading-[1.4] tracking-tight">
            We work slowly, and we work on a few things at a time. Each project
            begins with the site — its orientation, its existing light, the
            material that already belongs there — and the building is drawn out
            of those constraints rather than imposed on them.
          </p>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#3c3833]">
            The studio takes on three to four projects a year. We design in
            section before plan, in model before drawing, and in material before
            finish. The work is quiet and deliberate, and we are happiest when a
            building looks almost inevitable in its place.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function FormProjectGallery() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x space-y-20 sm:space-y-28">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.name}>
            <article className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-12 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <div className="lg:col-span-7">
                <SmartImage
                  src={p.image}
                  alt={p.name}
                  ratio="aspect-[4/3]"
                  className="rounded-sm"
                />
              </div>
              <div className="lg:col-span-5">
                <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#8a7d6a]">
                  {p.n} · {p.year}
                </span>
                <h3 className="mt-4 text-[clamp(1.75rem,3.5vw,2.5rem)] font-medium leading-tight">
                  {p.name}
                </h3>
                <div className="mt-2 font-sans text-[12px] uppercase tracking-[0.18em] text-[#5c5650]">
                  {p.typology} · {p.place}
                </div>
                <p className="mt-5 text-base leading-relaxed text-[#3c3833]">{p.blurb}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FormRecognition() {
  return (
    <section className="border-y border-[#1a1814]/12 bg-[#efece6] py-16">
      <div className="container-x">
        <Reveal>
          <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#8a7d6a]">
            Recognition
          </span>
        </Reveal>
        <div className="mt-6 divide-y divide-[#1a1814]/12">
          {RECOGNITION.map((r, i) => (
            <Reveal key={r.award} delay={i * 50}>
              <div className="flex items-center justify-between py-4">
                <span className="text-lg sm:text-xl">{r.award}</span>
                <span className="font-sans text-sm text-[#8a7d6a]">{r.year}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FormStudio() {
  return (
    <section id="studio" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <div>
              <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#8a7d6a]">
                Studio
              </span>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-medium leading-tight">
                A practice of seven
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-[#3c3833]">
                Form &amp; Field was founded in 2016 by Naomi Reyes and Tomas
                Halberg after a decade in the offices of Peter Zumthor and SO-IL.
                The studio is based in Brooklyn and works across North America
                and Europe.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6">
                {[
                  { v: '2016', l: 'Founded' },
                  { v: '7', l: 'Architects' },
                  { v: '3–4', l: 'Projects / yr' },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-sans text-2xl font-semibold text-[#1a1814]">{s.v}</div>
                    <div className="mt-1 font-sans text-[11px] uppercase tracking-[0.16em] text-[#8a7d6a]">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="space-y-4">
              {[
                { name: 'Naomi Reyes', role: 'Founding Partner' },
                { name: 'Tomas Halberg', role: 'Founding Partner' },
                { name: 'Adaeze Okafor', role: 'Senior Associate' },
                { name: 'Lior Avni', role: 'Associate' },
                { name: 'Margaux Dubois', role: 'Designer' },
              ].map((m) => (
                <div
                  key={m.name}
                  className="flex items-center justify-between border-b border-[#1a1814]/12 pb-3"
                >
                  <span className="text-lg">{m.name}</span>
                  <span className="font-sans text-[12px] uppercase tracking-[0.16em] text-[#8a7d6a]">
                    {m.role}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FormContact() {
  const { state, error, submit, reset } = useSubmit<FormEnquiry>();
  const [form, setForm] = useState({ name: '', email: '', site: '', message: '' });
  const done = state === 'success';
  return (
    <section id="contact" className="border-t border-[#1a1814]/12 bg-[#1a1814] py-24 text-[#f5f3ef] sm:py-32 scroll-mt-20">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-[#a89c84]">
                Contact
              </span>
              <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-tight">
                If you have a site in mind
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-[#c4baa6]">
                We take on a limited number of new commissions each year. If you
                have a project, send a short note about the site, the program,
                and your timing.
              </p>
              <div className="mt-8 space-y-1 text-sm text-[#c4baa6]">
                <div>studio@formandfield.co</div>
                <div>82 Atlantic Avenue, Brooklyn NY</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-sm border border-[#3c3833] bg-[#262220] p-8">
              {done ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <h3 className="text-2xl font-medium">Thank you</h3>
                  <p className="mt-2 max-w-xs text-base text-[#c4baa6]">
                    We have received your enquiry, {form.name || 'there'}, and will reply within a week.
                  </p>
                  <button
                    onClick={() => reset()}
                    className="mt-6 font-sans text-[12px] uppercase tracking-[0.18em] text-[#a89c84] underline-offset-8 hover:underline"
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
                        .from('form_enquiries')
                        .insert({
                          name: form.name,
                          email: form.email,
                          site_location: form.site || null,
                          message: form.message,
                        })
                        .single();
                      return { data: data as FormEnquiry | null, error: error ? error.message : null };
                    });
                  }}
                  className="space-y-5"
                >
                  <FField label="Name">
                    <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="f-input" placeholder="Your name" />
                  </FField>
                  <FField label="Email">
                    <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="f-input" placeholder="you@example.com" />
                  </FField>
                  <FField label="Site location">
                    <input value={form.site} onChange={(e) => setForm({ ...form, site: e.target.value })} className="f-input" placeholder="City / region" />
                  </FField>
                  <FField label="Briefly, the project">
                    <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="f-input resize-none" placeholder="Program, site, timing." />
                  </FField>
                  {state === 'error' && (
                    <p className="rounded-sm border border-red-500/30 bg-red-500/10 px-3 py-2 font-sans text-[12px] text-red-300">
                      {error ?? 'Could not send. Please try again.'}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={state === 'submitting'}
                    className="group flex w-full items-center justify-center gap-2 rounded-sm bg-[#f5f3ef] px-6 py-3.5 font-sans text-[12px] uppercase tracking-[0.24em] text-[#1a1814] transition-transform hover:scale-[1.02] disabled:opacity-60"
                  >
                    {state === 'submitting' ? (
                      <><Loader2 size={15} className="animate-spin" /> Sending…</>
                    ) : (
                      <>Send enquiry <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`
        .f-input {
          width: 100%;
          border-radius: 0.125rem;
          border: 1px solid #3c3833;
          background: #1a1814;
          padding: 0.7rem 0.9rem;
          font-family: 'Spectral', serif;
          font-size: 1rem;
          color: #f5f3ef;
          outline: none;
          transition: border-color 0.2s;
        }
        .f-input::placeholder { color: #6b6358; }
        .f-input:focus { border-color: #a89c84; }
      `}</style>
    </section>
  );
}

function FField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#a89c84]">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function FormFooter() {
  return (
    <footer className="bg-[#1a1814] py-10 text-[#a89c84]">
      <div className="container-x flex flex-col items-center justify-between gap-3 border-t border-[#3c3833] pt-8 text-[12px] uppercase tracking-[0.2em] sm:flex-row">
        <span>Form &amp; Field · Architecture</span>
        <span>Brooklyn · New York</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
