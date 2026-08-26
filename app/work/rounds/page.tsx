import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import CaseReveal from "./CaseReveal";

export const metadata: Metadata = {
  title: "Rounds — Case Study | Brask Studio",
  description:
    "How Brask Studio positioned and launched Rounds — a clinical reasoning app now used at 40+ medical schools — as a game rather than another question bank.",
};

const NAVY = "#0F1B2D";

const outcomes = [
  { label: "In use at", value: "40+ medical schools" },
  { label: "Case library", value: "500+ First Aid aligned" },
  { label: "Status", value: "Live on the App Store" },
];

/**
 * Product palette, sampled from the live interface. Used here as a record of
 * the system, not decoration — each color has one job in the product.
 */
const palette = [
  { hex: "#111828", name: "Ink", role: "Case text, headlines" },
  { hex: "#5B85D9", name: "Signal blue", role: "Clues, clinical content" },
  { hex: "#9A59B5", name: "Violet", role: "Brand, gradient end" },
  { hex: "#F89B55", name: "Streak amber", role: "Points, streaks, hints" },
  { hex: "#EDF6FF", name: "Clue surface", role: "Revealed clue cards" },
  { hex: "#E1E7F7", name: "Lavender", role: "Page ground" },
];

// TODO(ali): confirm scope — this list is what the launch surface shows.
// Add or cut lines so it matches exactly what Brask Studio delivered.
const deliverables = [
  "Positioning and messaging for the launch",
  "Marketing site design and build",
  "Product story: hero, how-it-works, FAQ, roadmap",
  "Interface system carried from app to web",
  "App Store conversion path",
  "Responsive build, mobile-first",
];

export default function RoundsCaseStudy() {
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
                Rounds
              </h1>
              <p className="text-lg sm:text-2xl text-[#374151] font-light leading-relaxed max-w-xl mb-7">
                A clinical reasoning app for medical students, launched as a
                game instead of another question bank — and now in use at 40+
                medical schools across the US.
              </p>
              <a
                href="https://getrounds.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6b7280] hover:text-[#111110] transition-colors"
              >
                Visit getrounds.app <ArrowUpRight className="w-3 h-3" />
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
              src="/portfolio/rounds.jpeg"
              alt="The Rounds launch site"
              width={1472}
              height={941}
              className="w-full h-auto"
              priority
            />
          </div>
          <p className="text-[11px] text-[#9ca3af] mt-3 tracking-wide">
            getrounds.app — the launch site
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
                Medical students don&apos;t need another place to store facts.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                <p>
                  By the time a student is studying for Step 1, they already
                  own the flashcard deck, the question bank, and the review
                  book. What none of those teach is the thing the exam is
                  actually testing: taking an incomplete picture and reasoning
                  toward the diagnosis.
                </p>
                <p>
                  Rounds is a different format — clues arrive one at a time,
                  and you decide when you know enough to commit. That&apos;s a
                  genuinely new mechanic, which makes it a hard thing to sell.
                  A new format has to be understood in about five seconds by
                  someone who has already spent money on three other resources
                  and assumes this is a fourth.
                </p>
                <p>
                  So the site had one job: make the format obvious, and make it
                  look like something a serious student would be seen using.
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
                Sell the feeling of getting it right, then explain how.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                <p>
                  The headline doesn&apos;t describe the product.{" "}
                  <span className="text-[#111110] font-normal">
                    Nail the Diagnosis. Every Single Time.
                  </span>{" "}
                  is the outcome a student wants, said in their language. The
                  explanation comes one line later, and it names the format
                  plainly rather than dressing it up: the progressive reveal
                  game that trains your clinical reasoning.
                </p>
                <p>
                  Credibility gets borrowed from things students already trust.
                  First Aid alignment, a real case count, and the App Store
                  badge do more work than any claim the site could make about
                  itself — so they sit above the fold, in that order.
                </p>
                <p>
                  And rather than describing the loop, the page shows it: the
                  hero image is a live case mid-reveal, five clues deep, with a
                  streak counter and points visible at the edges. You understand
                  the game before you read a word about it.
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
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_420px] gap-10 sm:gap-20 items-start">
            <div className="max-w-lg">
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-8">
                A case is a decision, not a question.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base font-light">
                <p>
                  Every case opens with a single clue. Read another and the
                  picture sharpens, but the case is worth less. Commit early and
                  you keep the points — the same tension a clinician feels
                  ordering one more test before calling it.
                </p>
                <p>
                  That tension is the entire product, and it&apos;s why the
                  format holds attention where a question bank doesn&apos;t.
                  It&apos;s also why it belongs on the marketing site as
                  something you can play, not something you read about.
                </p>
                <p className="text-sm text-[#6b7280]">
                  That loop, rebuilt here on this page — real case, real scoring
                  rule. Commit at one clue and the case is worth 50; ride it to
                  five and it&apos;s worth 10.
                </p>
              </div>
            </div>
            <div className="flex justify-center sm:justify-end">
              <CaseReveal />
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
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_340px] gap-10 sm:gap-20 items-start">
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-8 max-w-lg">
                Serious enough for medicine, light enough to play.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base font-light max-w-xl mb-10">
                <p>
                  A high-contrast serif carries the headline — the register of a
                  textbook, not a startup — while everything functional sits in
                  a geometric sans that stays legible at case-text sizes on a
                  phone.
                </p>
                <p>
                  Color is rationed. The blue-to-violet gradient appears only on
                  the thing you&apos;re meant to press. Clinical content is
                  always the same blue. Amber is reserved for reward — streaks,
                  points, hints — so progress reads instantly, without a legend.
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
                  src="/case-studies/rounds/app-detail.jpg"
                  alt="The Rounds app interface mid-case, with streak and points"
                  width={777}
                  height={1211}
                  className="w-full h-auto"
                />
              </div>
              <p className="text-[11px] text-[#9ca3af] mt-3 tracking-wide">
                Clue stack, streak, and scoring — the loop in one screen
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Positioning detail */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr] gap-10 sm:gap-20 items-center">
            <div className="rounded-lg overflow-hidden ring-1 ring-black/[0.06] bg-[#f3f2f1]">
              <Image
                src="/case-studies/rounds/positioning.jpg"
                alt="The Rounds hero: badge, headline, subhead, calls to action, and trust marks"
                width={1119}
                height={1074}
                className="w-full h-auto"
              />
            </div>
            <div className="max-w-md">
              <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em] mb-6">
                Above the fold
              </p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-8">
                Five elements, in the order a skeptic needs them.
              </p>
              <ol className="space-y-4">
                {[
                  "Proof it's real — live on the App Store",
                  "The outcome they want, in their language",
                  "The format, named plainly in one sentence",
                  "One primary action, one for the unconvinced",
                  "Trust marks: case count, First Aid, audience",
                ].map((item, i) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span
                      className="mt-0.5 w-5 h-5 rounded-full text-white text-[10px] flex items-center justify-center font-semibold flex-shrink-0"
                      style={{ backgroundColor: NAVY }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-sm text-[#374151] leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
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
                A launch surface that does the explaining.
              </p>
              <p className="text-[#374151] leading-relaxed text-base font-light mb-10 max-w-xl">
                The site carries the product&apos;s own interface language, so
                the step from page to App Store to first case never feels like
                three different products.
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
      {/* TODO(ali): if you have launch numbers — downloads, signups, school
          count at launch vs today, App Store rating — they belong here.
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
                Live on the App Store, and in use at 40+ medical schools
                across the US.
              </p>
              <p className="text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                A new study format only spreads if students can explain it to
                each other in one sentence. That sentence — the progressive
                reveal game for clinical reasoning — is now the product&apos;s
                own, and it carries from the site into the App Store listing and
                into the app itself without changing shape.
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
                If the format is new, the site has to teach it.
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
