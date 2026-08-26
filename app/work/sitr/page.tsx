import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import SeatMap from "./SeatMap";

export const metadata: Metadata = {
  title: "Sitr — Case Study | Brask Studio",
  description:
    "How Brask Studio positioned and launched Sitr — a real-time seating platform that takes the organizer out of the middle. 1,000+ attendees seated, no guest logins.",
};

const NAVY = "#0F1B2D";

const outcomes = [
  { label: "Attendees seated", value: "1,000+" },
  { label: "Guest logins", value: "None required" },
  { label: "Event setup", value: "About 2 minutes" },
];

/**
 * Product palette, sampled from the live interface. Every color has one job —
 * which is why the seat map reads without a legend after the first glance.
 */
const palette = [
  { hex: "#1D1B1C", name: "Ink", role: "Headlines, taken seats" },
  { hex: "#C45D3C", name: "Terracotta", role: "Primary action, your seat" },
  { hex: "#D4745B", name: "Clay", role: "Display accent" },
  { hex: "#7E8B7A", name: "Sage", role: "Live status, confirmations" },
  { hex: "#F5F3F0", name: "Cream", role: "Product surface" },
  { hex: "#E3DED6", name: "Sand", role: "Open seats, rules" },
];

const workflow = {
  before: [
    "Build the chart by hand in a spreadsheet",
    "Field seat requests by text and email",
    "Re-edit, re-export, reprint",
    "Handle swaps at the door on the night",
    "Hope the printed copy is the current one",
  ],
  after: [
    "Create the event — about two minutes",
    "Share one link with the guest list",
    "Guests pick their own seats, no account",
    "The chart updates live for everyone",
    "Walk in with the room already seated",
  ],
};

// TODO(ali): confirm scope — this is what the launch surface shows.
// Add or cut lines so it matches exactly what Brask Studio delivered.
const deliverables = [
  "Positioning and messaging for the launch",
  "Marketing site design and build",
  "Seat map as the hero demonstration",
  "Interface system carried from product to web",
  "Event photography direction and treatment",
  "Responsive build, mobile-first",
];

export default function SitrCaseStudy() {
  return (
    <div className="bg-[#fafaf9] text-[#111110] min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fafaf9]/90 backdrop-blur-sm border-b border-[#e7e5e4]">
        <div className="max-w-[1400px] mx-auto px-6 h-11 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-[11px] text-[#6b7280] hover:text-[#111110] transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            Brask Studio
          </Link>
          <Link
            href="/#contact"
            style={{ backgroundColor: NAVY }}
            className="text-white text-[11px] font-medium px-4 py-1.5 rounded-sm hover:opacity-85 transition-opacity"
          >
            Start a project
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-12 sm:pt-40 sm:pb-16 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em]">
              Case Study
            </span>
            <span className="text-[#e7e5e4]">/</span>
            <span className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em]">
              Healthcare SaaS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_380px] gap-10 sm:gap-20 items-end">
            <div>
              <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.02] text-[#111110] mb-6">
                Sitr
              </h1>
              <p className="text-lg sm:text-2xl text-[#374151] font-light leading-relaxed max-w-xl mb-7">
                A real-time seating platform for events where the chart actually
                matters — built so guests pick their own seats and the organizer
                stops being the middleman.
              </p>
              <a
                href="https://usesitr.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6b7280] hover:text-[#111110] transition-colors"
              >
                Visit usesitr.com <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* Outcomes bar */}
            <div className="divide-y divide-[#e7e5e4] border-t border-b border-[#e7e5e4] sm:border sm:rounded-lg sm:divide-none sm:border-[#e7e5e4]">
              {outcomes.map(({ label, value }) => (
                <div key={label} className="py-4 sm:px-5 sm:py-4">
                  <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.15em] mb-1">
                    {label}
                  </p>
                  <p className="text-sm font-semibold text-[#111110]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Launch site */}
      <section className="pb-14 sm:pb-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="rounded-lg overflow-hidden ring-1 ring-black/[0.06] bg-[#f3f2f1]">
            <Image
              src="/portfolio/sitr.jpeg"
              alt="The Sitr launch site"
              width={1636}
              height={964}
              className="w-full h-auto"
              priority
            />
          </div>
          <p className="text-[11px] text-[#9ca3af] mt-3 tracking-wide">
            usesitr.com — the launch site
          </p>
        </div>
      </section>

      {/* The Problem */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-8 sm:gap-24">
            <div>
              <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em]">
                The Problem
              </p>
            </div>
            <div className="max-w-2xl">
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-8">
                The spreadsheet was never really the problem.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                <p>
                  At a banquet or a gala, the seating chart is politics. Who
                  sits with their cohort, who is near the front, who cancels the
                  morning of. The organizer builds it in a spreadsheet because
                  that&apos;s what&apos;s at hand — and then spends two weeks as
                  a human router, taking requests by text and re-exporting a
                  file that is stale the moment it prints.
                </p>
                <p>
                  Replacing the spreadsheet with a nicer spreadsheet fixes
                  nothing. The bottleneck is that every change has to pass
                  through one person. Sitr&apos;s premise is to remove that
                  person from the loop entirely: let guests choose, and let the
                  chart maintain itself.
                </p>
                <p>
                  Which leaves the site with a persuasion problem. Anyone who
                  has run one of these events has a specific fear about handing
                  seats to guests, and it has to be answered before they will
                  read anything else.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Approach */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-8 sm:gap-24">
            <div>
              <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em]">
                The Approach
              </p>
            </div>
            <div className="max-w-2xl">
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-8">
                Name the pain in five words, then hand them the room.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                <p>
                  <span className="text-[#111110] font-normal">
                    Stop juggling spreadsheets. Start hosting.
                  </span>{" "}
                  is the before and after of the job, in the words a host would
                  use. No category noun, no feature — the sentence works whether
                  or not you have ever heard of the product.
                </p>
                <p>
                  The objection gets answered above the fold, disguised as a
                  statistic. <em className="not-italic text-[#111110]">Zero
                  guest logins needed</em> sits between setup time and less
                  seating drama, because &ldquo;will my guests have to make an
                  account&rdquo; is the first thing a host thinks and the fastest
                  way to lose them.
                </p>
                <p>
                  And the product isn&apos;t described, it&apos;s shown: a live
                  seat map floating over a real ballroom, mid-event, with a
                  confirmation landing in the corner. Software and occasion in
                  one frame. You know what it does and what it&apos;s for before
                  you read a word.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The mechanic — interactive */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em] mb-10">
            The Mechanic
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_460px] gap-10 sm:gap-20 items-start">
            <div className="max-w-lg">
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-8">
                The whole product is one tap.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base font-light">
                <p>
                  A guest gets a link, sees what&apos;s open, and taps a chair.
                  No account, no app, no reply-all. The organizer watches the
                  room fill instead of maintaining it.
                </p>
                <p>
                  The hard part is the second half of that sentence: two guests
                  reaching for the same chair at the same moment. The map is
                  live, so a seat is gone the instant someone takes it — which
                  is exactly the thing a shared spreadsheet cannot promise.
                </p>
                <p className="text-sm text-[#6b7280]">
                  The map below is that interface, rebuilt on this page. Take a
                  seat — and notice the room filling around you while you decide.
                </p>
              </div>
            </div>
            <div className="flex justify-center sm:justify-end">
              <SeatMap />
            </div>
          </div>
        </div>
      </section>

      {/* Workflow replaced */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em] mb-10">
            The Workflow It Replaces
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#e7e5e4] border border-[#e7e5e4] rounded-lg overflow-hidden">
            <div className="bg-[#fafaf9] p-7 sm:p-9">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#9ca3af] mb-5">
                Before — the spreadsheet
              </p>
              <ol className="space-y-4">
                {workflow.before.map((step, i) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#e7e5e4] text-[#6b7280] text-[10px] flex items-center justify-center font-semibold flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm text-[#6b7280] leading-relaxed">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="bg-[#fafaf9] p-7 sm:p-9">
              <p
                className="text-[11px] uppercase tracking-[0.14em] mb-5"
                style={{ color: "#C45D3C" }}
              >
                After — one link
              </p>
              <ol className="space-y-4">
                {workflow.after.map((step, i) => (
                  <li key={step} className="flex items-start gap-3.5">
                    <span
                      className="mt-0.5 w-5 h-5 rounded-full text-white text-[10px] flex items-center justify-center font-semibold flex-shrink-0"
                      style={{ backgroundColor: "#C45D3C" }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-sm text-[#374151] leading-relaxed">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* The system */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em] mb-10">
            The System
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_420px] gap-10 sm:gap-20 items-start">
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-8 max-w-lg">
                Closer to an invitation than a dashboard.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base font-light max-w-xl mb-10">
                <p>
                  The display face is a high-contrast serif, set large and
                  spaced like stationery — the register of the event itself, not
                  of event software. Everything operational drops into a plain
                  sans, so the interface never competes with the room.
                </p>
                <p>
                  Terracotta is the only saturated color, and it means one
                  thing: this is yours, or this is the action. Seats you
                  can&apos;t have are ink. Sage carries status — live, confirmed
                  — so a glance at the map tells you where you stand without
                  reading the key twice.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-[#e7e5e4] border border-[#e7e5e4] rounded-lg overflow-hidden">
                {palette.map(({ hex, name, role }) => (
                  <div key={hex} className="bg-[#fafaf9] p-4">
                    <div
                      className="h-12 rounded-md mb-3 ring-1 ring-black/[0.06]"
                      style={{ backgroundColor: hex }}
                    />
                    <p className="text-xs font-semibold text-[#111110]">
                      {name}
                    </p>
                    <p className="text-[11px] text-[#9ca3af] font-mono mt-0.5">
                      {hex}
                    </p>
                    <p className="text-[11px] text-[#6b7280] mt-1.5 leading-snug">
                      {role}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="rounded-lg overflow-hidden ring-1 ring-black/[0.06] bg-[#f3f2f1]">
                <Image
                  src="/case-studies/sitr/seatmap.jpg"
                  alt="The Sitr seat map with a live event, table grid, and seat confirmation"
                  width={1181}
                  height={972}
                  className="w-full h-auto"
                />
              </div>
              <p className="text-[11px] text-[#9ca3af] mt-3 tracking-wide">
                Six tables, three seat states, one confirmation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Above the fold */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr] gap-10 sm:gap-20 items-center">
            <div className="rounded-lg overflow-hidden ring-1 ring-black/[0.06] bg-[#f3f2f1]">
              <Image
                src="/case-studies/sitr/hero-block.jpg"
                alt="The Sitr hero: proof badge, headline, subhead, calls to action, and stats"
                width={1246}
                height={1407}
                className="w-full h-auto"
              />
            </div>
            <div className="max-w-md">
              <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em] mb-6">
                Above the fold
              </p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-8">
                Every line answers a question the host is already asking.
              </p>
              <dl className="space-y-5">
                {[
                  {
                    q: "Has anyone actually used this?",
                    a: "Seated over 1,000 event attendees — the badge, before the headline",
                  },
                  {
                    q: "What is this for?",
                    a: "Stop juggling spreadsheets. Start hosting.",
                  },
                  {
                    q: "What does it do, exactly?",
                    a: "Guests choose their own seats — so you can focus on what actually matters",
                  },
                  {
                    q: "How much work is this for me?",
                    a: "2 min setup · 0 guest logins · 100% less seating drama",
                  },
                ].map(({ q, a }) => (
                  <div
                    key={q}
                    className="border-l-2 pl-4"
                    style={{ borderColor: "#E3DED6" }}
                  >
                    <dt className="text-sm font-semibold text-[#111110] mb-1">
                      {q}
                    </dt>
                    <dd className="text-sm text-[#6b7280] leading-relaxed">
                      {a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* What Was Built */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-8 sm:gap-24">
            <div>
              <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em]">
                What Was Built
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-8 max-w-lg">
                A launch surface that seats you before you sign up.
              </p>
              <p className="text-[#374151] leading-relaxed text-base font-light mb-10 max-w-xl">
                The site borrows the product&apos;s own interface for its hero,
                so the first thing a visitor sees is the thing they will
                actually use — not an illustration of it.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-3">
                {deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[#374151]"
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: NAVY }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The Result */}
      {/* TODO(ali): if you have real numbers — events run, schools using it,
          organizer hours saved, signups since launch — they belong here.
          Everything currently stated is verifiable from the live product. */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-8 sm:gap-24">
            <div>
              <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em]">
                The Result
              </p>
            </div>
            <div className="max-w-2xl">
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-8">
                Over 1,000 attendees seated, none of whom made an account.
              </p>
              <p className="text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                The platform now runs the seating for medical school events at
                scale — the same events that used to be held together by a
                spreadsheet and one very patient organizer. The pitch survives
                contact with the room: guests pick, the chart holds, and nobody
                needed to be taught how.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
            <div>
              <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em] mb-5">
                Next
              </p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug max-w-md">
                If the product is simple, the site should prove it in one tap.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/#work"
                className="text-xs text-[#6b7280] hover:text-[#111110] transition-colors"
              >
                ← All work
              </Link>
              <Link
                href="/#contact"
                style={{ backgroundColor: NAVY }}
                className="inline-flex items-center gap-2.5 text-white text-xs font-medium px-5 py-2.5 rounded-sm transition-opacity hover:opacity-85"
              >
                Start a project <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[#e7e5e4]">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <span className="text-xs text-[#9ca3af]">
            © {new Date().getFullYear()} Brask Studio
          </span>
          <Link
            href="/"
            className="text-[11px] text-[#9ca3af] hover:text-[#6b7280] transition-colors"
          >
            braskstudio.com
          </Link>
        </div>
      </footer>
    </div>
  );
}
