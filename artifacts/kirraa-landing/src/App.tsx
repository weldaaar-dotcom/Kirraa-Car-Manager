import { type ReactNode, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Circle,
  Command,
  Menu,
  MoveUpRight,
  Plus,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

function Home() {
  const [annual, setAnnual] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="page-grain min-h-[100dvh] overflow-hidden">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-[#f3f1eb]/90 backdrop-blur-xl">
        <nav aria-label="Main navigation" className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#top" onClick={closeMenu} className="focus-ring flex items-center gap-2.5" aria-label="Kirraa home" data-testid="link-home">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#171715] text-[#f3f1eb]"><span className="display text-[21px] font-semibold leading-none">k</span></span>
            <span className="display text-[23px] font-semibold tracking-[-.075em]">kirraa</span>
          </a>
          <div className="hidden items-center gap-9 md:flex">
            <a className="nav-link text-[12px] font-semibold text-black/60 transition hover:text-black" href="#product" data-testid="link-product">Product</a>
            <a className="nav-link text-[12px] font-semibold text-black/60 transition hover:text-black" href="#workflow" data-testid="link-workflow">How it works</a>
            <a className="nav-link text-[12px] font-semibold text-black/60 transition hover:text-black" href="#pricing" data-testid="link-pricing-nav">Pricing</a>
            <a className="nav-link text-[12px] font-semibold text-black/60 transition hover:text-black" href="#questions" data-testid="link-faq-nav">Questions</a>
          </div>
          <a href="#pricing" className="focus-ring hidden items-center gap-2 rounded-full bg-[#171715] px-5 py-3 text-[11px] font-bold text-[#f3f1eb] transition hover:bg-black md:flex" data-testid="link-view-plan">
            One clear plan <ArrowUpRight size={14} strokeWidth={1.8} />
          </a>
          <button aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-black/15 md:hidden" data-testid="button-menu">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
        {menuOpen && <div className="border-t border-black/10 px-5 py-4 md:hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col">
            {[['Product', '#product'], ['How it works', '#workflow'], ['Pricing', '#pricing'], ['Questions', '#questions']].map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="border-b border-black/10 py-3.5 text-sm font-semibold" data-testid={`mobile-link-${label.toLowerCase().replaceAll(' ', '-')}`}>{label}</a>)}
          </div>
        </div>}
      </header>

      <main id="top">
        <section className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pb-16 lg:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-10">
            <div className="relative z-10">
              <div className="reveal mono mb-7 flex items-center gap-3 text-[9px] font-medium text-black/50 sm:text-[10px]">
                <span className="h-[1px] w-8 bg-black/45" /> CAR RENTAL OPERATIONS, IN ORDER
              </div>
              <h1 className="display reveal max-w-[680px] text-[clamp(3.45rem,7.5vw,7.4rem)] font-medium leading-[.91] text-[#171715]">
                Every car.<br />Every booking.<br /><span className="text-black/35">In its place.</span>
              </h1>
              <p className="reveal reveal-delay mt-7 max-w-[435px] text-[15px] leading-[1.8] text-black/60 sm:text-[16px]">
                Kirraa brings your fleet and bookings into one clear system—so the day runs with less chasing, and more control.
              </p>
              <div className="reveal reveal-late mt-8 flex flex-wrap items-center gap-5">
                <a href="#product" className="focus-ring group inline-flex items-center gap-3 rounded-full bg-[#171715] px-6 py-4 text-[12px] font-bold text-[#f3f1eb] transition hover:gap-4" data-testid="link-see-kirraa">
                  See how Kirraa works <ArrowRight size={15} />
                </a>
                <a href="#pricing" className="focus-ring inline-flex items-center gap-2 text-[12px] font-bold text-black/65 hover:text-black" data-testid="link-pricing-hero">Explore the plan <ArrowDown size={14} /></a>
              </div>
              <div className="mt-12 flex items-center gap-4 border-t border-black/15 pt-5 sm:mt-16">
                <span className="mono text-[9px] text-black/45">BUILT AROUND</span>
                <span className="h-3 w-px bg-black/20" />
                <span className="text-[11px] font-semibold text-black/65">The moving parts of a rental day.</span>
              </div>
            </div>
            <div className="reveal reveal-delay relative min-w-0 lg:ml-0">
              <div className="absolute -right-4 -top-9 z-0 hidden h-[84%] w-[88%] border border-black/15 sm:block" />
              <ProductWindow />
              <div className="absolute -bottom-5 -left-2 z-10 hidden items-center gap-3 border border-black/15 bg-[#f3f1eb] px-4 py-3 sm:flex">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-black text-[#f3f1eb]"><Check size={14} /></span>
                <span><span className="mono block text-[8px] text-black/40">THE DAILY VIEW</span><span className="mt-1 block text-[11px] font-bold">Clear at a glance.</span></span>
              </div>
            </div>
          </div>
          <div className="line-draw mt-16 h-px w-full origin-left bg-black/20 lg:mt-24" />
          <div className="mt-4 flex justify-between text-[9px] text-black/40 sm:text-[10px]">
            <span className="mono">01 / THE OVERVIEW</span><span className="mono">A calmer way to run your fleet</span>
          </div>
        </section>

        <section className="bg-[#171715] text-[#f3f1eb]" id="manifesto">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[.52fr_1fr] lg:gap-24 lg:px-12 lg:py-32">
            <div className="mono flex items-start gap-3 text-[10px] text-white/45"><span className="mt-[6px] h-[1px] w-7 bg-white/40" /> A BETTER KIND OF BUSY</div>
            <div>
              <p className="display max-w-[920px] text-[clamp(2rem,4.6vw,4.6rem)] font-medium leading-[1.08] tracking-[-.06em]">
                Rental work moves fast.<br /><span className="text-white/40">Your system should make it feel simpler.</span>
              </p>
              <div className="mt-12 grid gap-8 border-t border-white/20 pt-6 sm:grid-cols-3 sm:gap-7">
                <div><span className="mono text-[9px] text-white/40">01 — KNOW</span><p className="mt-3 max-w-[220px] text-[13px] leading-6 text-white/70">See what is available, booked, or due back without piecing it together.</p></div>
                <div><span className="mono text-[9px] text-white/40">02 — PREPARE</span><p className="mt-3 max-w-[220px] text-[13px] leading-6 text-white/70">Keep the next handover and the work around it in view.</p></div>
                <div><span className="mono text-[9px] text-white/40">03 — MOVE</span><p className="mt-3 max-w-[220px] text-[13px] leading-6 text-white/70">Spend less of the day looking for details. Keep your attention on the customer.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="product" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <div className="grid gap-9 lg:grid-cols-[.6fr_1fr] lg:gap-20">
            <div>
              <SectionLabel number="02" label="A CLEARER VIEW" />
              <h2 className="display mt-7 max-w-[430px] text-[clamp(2.4rem,5vw,4.7rem)] font-medium leading-[.98]">Your operation, on one screen.</h2>
              <p className="mt-6 max-w-[390px] text-[14px] leading-7 text-black/55">A practical workspace for the things your rental team needs to keep close: the cars, the calendar, and what needs attention next.</p>
              <div className="mt-9 space-y-0 border-t border-black/20">
                <FeatureLine index="01" title="Fleet at a glance" text="Vehicle status stays visible, not buried in a thread." />
                <FeatureLine index="02" title="Bookings in context" text="See upcoming reservations alongside the cars they belong to." />
                <FeatureLine index="03" title="The next thing, surfaced" text="Keep handovers and returns from getting lost in the rush." />
              </div>
            </div>
            <div className="relative pt-2 lg:pt-12">
              <div className="absolute right-0 top-0 hidden h-[94%] w-[93%] border border-black/15 lg:block" />
              <div className="relative z-10"><ProductWindow expanded /></div>
              <div className="relative z-10 mt-4 flex items-center justify-between text-[9px] text-black/40 sm:mt-6">
                <span className="mono">KIRRAA / DAILY OPERATIONS</span><span className="mono">DESIGNED FOR THE REAL DAY</span>
              </div>
            </div>
          </div>
        </section>

        <section id="workflow" className="border-y border-black/15 bg-[#e8e6df]">
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
            <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
              <div><SectionLabel number="03" label="THE DAILY RHYTHM" /><h2 className="display mt-7 max-w-[620px] text-[clamp(2.6rem,5vw,5rem)] font-medium leading-[.96]">From first key to last return.</h2></div>
              <p className="max-w-[300px] pb-1 text-[13px] leading-6 text-black/55">Kirraa follows the shape of a rental day, keeping the details connected as the day unfolds.</p>
            </div>
            <div className="relative mt-16 grid gap-0 md:grid-cols-3">
              <div className="absolute left-0 right-0 top-[23px] hidden h-px bg-black/20 md:block" />
              <WorkflowStep number="01" title="Start with the fleet" text="Get a clear read on the vehicles in your care and their current status." tag="VEHICLES" />
              <WorkflowStep number="02" title="Line up the bookings" text="Keep reservation details and their timing together in one view." tag="RESERVATIONS" />
              <WorkflowStep number="03" title="Stay ready to hand over" text="Know what is coming up so the next pickup or return is easier to prepare." tag="HANDOVERS" />
            </div>
          </div>
        </section>

        <section className="bg-[#171715] text-[#f3f1eb]" id="capabilities">
          <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
            <div className="grid gap-12 lg:grid-cols-[.75fr_1fr] lg:gap-24">
              <div><SectionLabel number="04" label="THE USEFUL DETAILS" inverse /><h2 className="display mt-7 max-w-[470px] text-[clamp(2.5rem,5vw,4.7rem)] font-medium leading-[.98]">Less scattered.<br /><span className="text-white/40">More in sync.</span></h2><p className="mt-6 max-w-[360px] text-[13px] leading-7 text-white/55">Kirraa brings the everyday pieces of car rental operations into a focused home base.</p></div>
              <div className="grid grid-cols-1 gap-px bg-white/20 sm:grid-cols-2">
                <Capability icon={<Command size={17} />} title="A shared home base" text="Keep the working view in one place, ready for the whole team." />
                <Capability icon={<CalendarDays size={17} />} title="Bookings with a timeline" text="Understand what is next and when each vehicle is expected." />
                <Capability icon={<SlidersHorizontal size={17} />} title="Fleet status, clearly" text="Bring the current state of your vehicles into focus." />
                <Capability icon={<Search size={17} />} title="Details within reach" text="Find the information you need without switching between lists." />
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1fr] lg:gap-24">
            <div>
              <SectionLabel number="05" label="STRAIGHTFORWARD PRICING" />
              <h2 className="display mt-7 max-w-[520px] text-[clamp(2.8rem,5.5vw,5.4rem)] font-medium leading-[.94]">One plan.<br />No guessing.</h2>
              <p className="mt-7 max-w-[360px] text-[14px] leading-7 text-black/55">Everything Kirraa offers, for one clear price. Choose the billing rhythm that suits your business.</p>
              <div className="mt-10 inline-flex items-center gap-1 rounded-full border border-black/15 p-1" role="group" aria-label="Billing frequency">
                <button onClick={() => setAnnual(false)} aria-pressed={!annual} className={`focus-ring rounded-full px-4 py-2.5 text-[11px] font-bold transition ${!annual ? 'bg-[#171715] text-[#f3f1eb]' : 'text-black/55 hover:text-black'}`} data-testid="button-monthly">Monthly</button>
                <button onClick={() => setAnnual(true)} aria-pressed={annual} className={`focus-ring flex items-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-bold transition ${annual ? 'bg-[#171715] text-[#f3f1eb]' : 'text-black/55 hover:text-black'}`} data-testid="button-yearly">Yearly <span className={`rounded-full px-1.5 py-0.5 text-[8px] ${annual ? 'bg-white/15 text-white/75' : 'bg-black/5 text-black/50'}`}>SAVE</span></button>
              </div>
            </div>
            <div className="relative border border-black/20 bg-[#e8e6df] p-6 sm:p-9 lg:p-11">
              <div className="absolute right-0 top-0 h-12 w-12 border-b border-l border-black/20" />
              <div className="flex items-start justify-between gap-4">
                <div><span className="mono text-[9px] text-black/45">KIRRAA / FULL ACCESS</span><h3 className="display mt-3 text-2xl font-semibold tracking-[-.05em]">The one plan</h3></div>
                <span className="mono rounded-full border border-black/20 px-3 py-2 text-[8px] text-black/50">ALL FEATURES</span>
              </div>
              <div className="mt-10 border-y border-black/20 py-7">
                <div className="flex items-end gap-2">
                  <span className="display text-[clamp(3.5rem,8vw,6rem)] font-medium leading-[.85] tracking-[-.08em]" data-testid="text-plan-price">{annual ? '2,400' : '250'}</span>
                  <span className="mb-1 text-[12px] font-bold text-black/50">DH / {annual ? 'year' : 'month'}</span>
                </div>
                <p className="mt-4 text-[12px] text-black/55" data-testid="text-plan-billing">{annual ? 'Billed yearly at 2,400 DH.' : 'Billed monthly at 250 DH.'}</p>
              </div>
              <div className="grid gap-x-5 gap-y-4 py-7 sm:grid-cols-2">
                {['Fleet overview', 'Booking management', 'Daily operations view', 'One clear workspace'].map(item => <div key={item} className="flex items-center gap-2.5 text-[11px] font-semibold text-black/70"><Check size={14} strokeWidth={2} />{item}</div>)}
              </div>
              <a href="#questions" className="focus-ring group flex w-full items-center justify-between bg-[#171715] px-5 py-4 text-[12px] font-bold text-[#f3f1eb] transition hover:bg-black" data-testid="link-pricing-questions">
                See the common questions <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </a>
              <p className="mt-4 text-center text-[10px] text-black/45">No checkout or signup here. Just the details, plainly stated.</p>
            </div>
          </div>
        </section>

        <section id="questions" className="border-t border-black/15 bg-[#e8e6df]">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[.65fr_1fr] lg:gap-24 lg:px-12">
            <div><SectionLabel number="06" label="GOOD TO KNOW" /><h2 className="display mt-7 max-w-[400px] text-[clamp(2.8rem,5vw,4.7rem)] font-medium leading-[.96]">A few things, answered.</h2><p className="mt-6 max-w-[320px] text-[13px] leading-6 text-black/55">A straight answer is a good place to start.</p></div>
            <div className="border-t border-black/20">
              <Faq question="What is Kirraa?" answer="Kirraa is a workspace for car rental teams to keep track of their vehicles and bookings in one clear system." />
              <Faq question="Who is Kirraa for?" answer="It is designed for rental agencies that want a more organized view of day-to-day fleet and booking operations." />
              <Faq question="How much does it cost?" answer="There is one plan: 250 DH per month, or 2,400 DH per year when billed yearly." />
              <Faq question="What is included in the plan?" answer="The plan includes Kirraa's core workspace for fleet overview, booking management, and your daily operations view." />
              <Faq question="Can I start using Kirraa from this page?" answer="Not yet. This page shares what Kirraa is and what it costs; signup and checkout are not available here." />
            </div>
          </div>
        </section>

        <section className="bg-[#171715] text-[#f3f1eb]">
          <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
            <div className="flex flex-col justify-between gap-8 border-b border-white/20 pb-12 sm:flex-row sm:items-end">
              <div><span className="mono text-[9px] text-white/40">KIRRAA / FOR THE DAY AHEAD</span><h2 className="display mt-5 max-w-[760px] text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[.9]">Bring the day into focus.</h2></div>
              <a href="#top" className="focus-ring group inline-flex shrink-0 items-center gap-3 self-start border border-white/35 px-5 py-4 text-[11px] font-bold text-white transition hover:bg-white hover:text-black sm:self-end" data-testid="link-back-top">Back to the top <MoveUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></a>
            </div>
            <footer className="flex flex-col gap-5 pt-6 text-[10px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
              <a href="#top" className="focus-ring inline-flex items-center gap-2.5 text-white" data-testid="link-footer-home"><span className="grid h-7 w-7 place-items-center rounded-full border border-white/45"><span className="display text-[17px] font-semibold">k</span></span><span className="display text-[19px] font-semibold tracking-[-.07em]">kirraa</span></a>
              <span>Clearer days for car rental teams.</span>
              <div className="flex gap-5"><a className="hover:text-white" href="#product" data-testid="link-footer-product">Product</a><a className="hover:text-white" href="#pricing" data-testid="link-footer-pricing">Pricing</a><a className="hover:text-white" href="#questions" data-testid="link-footer-questions">Questions</a></div>
              <span>© {new Date().getFullYear()} Kirraa</span>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionLabel({ number, label, inverse = false }: { number: string; label: string; inverse?: boolean }) {
  return <div className={`mono flex items-center gap-3 text-[9px] ${inverse ? 'text-white/45' : 'text-black/45'}`}><span className="font-medium">{number}</span><span className={`h-px w-8 ${inverse ? 'bg-white/40' : 'bg-black/40'}`} />{label}</div>;
}

function FeatureLine({ index, title, text }: { index: string; title: string; text: string }) {
  return <div className="grid grid-cols-[35px_1fr] gap-3 border-b border-black/20 py-5">
    <span className="mono pt-1 text-[9px] text-black/40">{index}</span><div><h3 className="text-[13px] font-bold">{title}</h3><p className="mt-1.5 text-[11px] leading-5 text-black/55">{text}</p></div>
  </div>;
}

function WorkflowStep({ number, title, text, tag }: { number: string; title: string; text: string; tag: string }) {
  return <article className="relative border-t border-black/20 py-7 md:border-t-0 md:pr-10">
    <div className="relative z-10 mb-8 grid h-[46px] w-[46px] place-items-center rounded-full border border-black/35 bg-[#e8e6df]"><span className="mono text-[10px]">{number}</span></div>
    <span className="mono text-[8px] text-black/40">{tag}</span><h3 className="display mt-3 text-[25px] font-medium tracking-[-.05em]">{title}</h3><p className="mt-3 max-w-[270px] text-[12px] leading-6 text-black/55">{text}</p>
  </article>;
}

function Capability({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return <article className="min-h-[190px] bg-[#171715] p-6 sm:p-7">
    <span className="grid h-9 w-9 place-items-center border border-white/25 text-white/80">{icon}</span><h3 className="mt-6 text-[13px] font-bold">{title}</h3><p className="mt-2 max-w-[250px] text-[11px] leading-5 text-white/50">{text}</p>
  </article>;
}

function Faq({ question, answer }: { question: string; answer: string }) {
  return <details className="group border-b border-black/20 py-5">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-[13px] font-bold [&::-webkit-details-marker]:hidden">
      {question}<span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-black/20 transition-transform group-open:rotate-180"><ChevronDown size={14} /></span>
    </summary>
    <p className="max-w-[550px] pr-8 pt-4 text-[12px] leading-6 text-black/55">{answer}</p>
  </details>;
}

function ProductWindow({ expanded = false }: { expanded?: boolean }) {
  const rows = [
    ['Toyota Yaris', 'B 1842', 'On rent', 'Today · 17:30'],
    ['Dacia Duster', 'B 3071', 'Available', 'Ready to go'],
    ['Hyundai i20', 'B 5294', 'Returning', 'Today · 18:00'],
    ['Kia Picanto', 'B 6630', 'Available', 'Ready to go'],
  ];
  return <div className="dashboard-shadow relative z-[1] overflow-hidden border border-black/15 bg-[#f8f7f3]">
    <div className="flex h-10 items-center justify-between border-b border-black/10 bg-[#eeece6] px-3 sm:h-12 sm:px-5">
      <div className="flex items-center gap-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#171715] text-[#f3f1eb]"><span className="display text-[12px] font-semibold">k</span></span><span className="text-[9px] font-extrabold tracking-[-.04em] sm:text-[10px]">kirraa</span><span className="mx-1 h-3 w-px bg-black/15" /><span className="text-[8px] text-black/45 sm:text-[9px]">Workspace</span></div>
      <div className="flex items-center gap-2 text-[8px] text-black/45"><span className="hidden sm:inline">Tuesday, 18 June</span><span className="grid h-6 w-6 place-items-center rounded-full border border-black/15 text-[8px] font-bold text-black/70">A</span></div>
    </div>
    <div className="grid min-h-[290px] grid-cols-[37px_1fr] sm:min-h-[386px] sm:grid-cols-[55px_1fr]">
      <aside className="flex flex-col items-center gap-4 border-r border-black/10 bg-[#f2f0ea] py-4 sm:gap-5 sm:py-6">
        <span className="grid h-6 w-6 place-items-center bg-black text-white"><Command size={12} /></span><CalendarDays size={14} className="text-black/45" /><SlidersHorizontal size={14} className="text-black/45" /><Circle size={13} className="text-black/45" />
      </aside>
      <div className="min-w-0 p-3 sm:p-6">
        <div className="flex items-start justify-between gap-2">
          <div><p className="mono text-[7px] text-black/40 sm:text-[8px]">TUESDAY / 18 JUNE</p><h3 className="display mt-1 text-[18px] font-semibold tracking-[-.06em] sm:text-[24px]">Good morning, Amine.</h3><p className="mt-1 text-[8px] text-black/45 sm:text-[9px]">Here&apos;s the shape of your day.</p></div>
          <span className="inline-flex items-center gap-1.5 bg-[#171715] px-2.5 py-2 text-[8px] font-bold text-white sm:px-3"><Plus size={12} /> <span className="hidden sm:inline">New booking</span></span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-3">
          <MiniStat label="FLEET" value="12" detail="vehicles" />
          <MiniStat label="ON RENT" value="07" detail="currently out" />
          <MiniStat label="AVAILABLE" value="05" detail="ready to go" />
        </div>
        <div className="mt-4 border border-black/10 bg-[#fbfaf7] sm:mt-5">
          <div className="flex items-center justify-between border-b border-black/10 px-2.5 py-2.5 sm:px-4 sm:py-3">
            <div><h4 className="text-[9px] font-bold sm:text-[10px]">Fleet overview</h4><p className="mt-0.5 text-[7px] text-black/40 sm:text-[8px]">A quick look at every vehicle</p></div>
            <div className="flex gap-2 text-black/35"><Search size={12} /><SlidersHorizontal size={12} /></div>
          </div>
          <div className="grid grid-cols-[1.2fr_.7fr_.8fr] border-b border-black/10 px-2.5 py-2 text-[6px] font-bold text-black/40 sm:px-4 sm:text-[7px]"><span>VEHICLE</span><span>STATUS</span><span>NEXT UPDATE</span></div>
          {(expanded ? rows : rows.slice(0, 3)).map((row, i) => <div key={row[1]} className={`grid grid-cols-[1.2fr_.7fr_.8fr] items-center border-b border-black/[.07] px-2.5 py-2.5 last:border-0 sm:px-4 sm:py-3 ${i === 0 && expanded ? 'bg-[#f3f1eb]' : ''}`}>
            <span className="min-w-0"><span className="block truncate text-[8px] font-bold sm:text-[9px]">{row[0]}</span><span className="mt-0.5 block text-[6px] text-black/40 sm:text-[7px]">{row[1]}</span></span>
            <span className="flex items-center gap-1 text-[7px] text-black/65 sm:gap-1.5 sm:text-[8px]"><span className={`h-1.5 w-1.5 rounded-full ${row[2] === 'Available' ? 'bg-black' : 'border border-black/50'}`} />{row[2]}</span>
            <span className="truncate text-[7px] text-black/50 sm:text-[8px]">{row[3]}</span>
          </div>)}
        </div>
        <div className="mt-3 flex items-center justify-between text-[7px] text-black/40 sm:mt-4 sm:text-[8px]"><span>Bookings & returns</span><span className="flex items-center gap-1">View schedule <ArrowRight size={9} /></span></div>
        {expanded && <div className="mt-2 grid grid-cols-2 gap-2 sm:gap-3">
          <div className="flex items-center justify-between border border-black/10 bg-[#fbfaf7] p-2.5 sm:p-3"><span><span className="mono block text-[6px] text-black/40 sm:text-[7px]">NEXT PICKUP</span><span className="mt-1 block text-[8px] font-bold sm:text-[9px]">Dacia Duster</span></span><span className="text-[7px] text-black/45 sm:text-[8px]">14:30</span></div>
          <div className="flex items-center justify-between border border-black/10 bg-[#fbfaf7] p-2.5 sm:p-3"><span><span className="mono block text-[6px] text-black/40 sm:text-[7px]">NEXT RETURN</span><span className="mt-1 block text-[8px] font-bold sm:text-[9px]">Hyundai i20</span></span><span className="text-[7px] text-black/45 sm:text-[8px]">18:00</span></div>
        </div>}
      </div>
    </div>
  </div>;
}

function MiniStat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <div className="border border-black/10 bg-[#fbfaf7] p-2 sm:p-3"><span className="mono block text-[6px] text-black/40 sm:text-[7px]">{label}</span><div className="mt-1 flex items-end gap-1.5 sm:mt-2"><span className="display text-[18px] font-medium leading-none sm:text-[22px]">{value}</span><span className="mb-[1px] truncate text-[6px] text-black/40 sm:text-[7px]">{detail}</span></div></div>;
}

function Router() {
  return (
    // Keep a shared shell (sidebar, navbar) outside the boundary so it
    // survives a page crash.
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
