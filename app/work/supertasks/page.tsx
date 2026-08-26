import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import KeyboardDemo from "./KeyboardDemo";

export const metadata: Metadata = {
  title: "SuperTasks — Case Study | Brask Studio",
  description:
    "How Brask Studio positioned SuperTasks — a free, local-only Mac task manager — by selling the absences: no account, no subscription, no cloud.",
};

const NAVY = "#0F1B2D";
const INDIGO = "#5B6AFF";

const outcomes = [
  { label: "Platform", value: "macOS 12+, Apple Silicon" },
  { label: "Account required", value: "None, ever" },
  { label: "Download", value: "~25 MB, free" },
];

/** Sampled from the live site. */
const palette = [
  { hex: "#0A0A0A", name: "Black", role: "Page ground" },
  { hex: "#5B6AFF", name: "Indigo", role: "Headline half, actions, selection" },
  { hex: "#7753ED", name: "Violet", role: "App mark" },
  { hex: "#F5F5F5", name: "White", role: "Display type" },
  { hex: "#717171", name: "Gray", role: "Body copy" },
  { hex: "#1A1A20", name: "Panel", role: "App surface" },
];

/** The objections a download page has to clear, and the line that clears each. */
const objections = [
  {
    fear: "Do I have to make an account?",
    answer: "No account, ever — in the eyebrow, above the headline",
  },
  {
    fear: "Is this going to become a subscription?",
    answer: "Free forever, stated twice before the button",
  },
  {
    fear: "Where does my data go?",
    answer: "Your data stays on your Mac. No cloud.",
  },
  {
    fear: "Will it run on my machine?",
    answer: "macOS 12+ · Apple Silicon (M1–M4) · ~25 MB · v1.0.0",
  },
];

// TODO(ali): confirm scope — this is what the launch surface shows.
// Add or cut lines so it matches exactly what Brask Studio delivered.
const deliverables = [
  "Positioning around the absences",
  "Marketing site design and build",
  "Shortcut and features documentation",
  "Download path with system requirements",
  "Product interface language carried to web",
  "Responsive build, mobile-first",
];

export default function SuperTasksCaseStudy() {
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
              Productivity
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_380px] gap-10 sm:gap-20 items-end">
            <div>
              <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.02] text-[#111110] mb-6">
                SuperTasks
              </h1>
              <p className="text-lg sm:text-2xl text-[#374151] font-light leading-relaxed max-w-xl mb-7">
                A keyboard-first Mac task manager with no account, no
                subscription, and no cloud — sold on everything it deliberately
                doesn&apos;t do.
              </p>
              <a
                href="https://supertasks-app.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6b7280] hover:text-[#111110] transition-colors"
              >
                Visit the site <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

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
          <div className="rounded-lg overflow-hidden ring-1 ring-black/[0.06] bg-[#0A0A0A]">
            <Image
              src="/portfolio/Supertasks.png"
              alt="The SuperTasks launch site"
              width={1653}
              height={972}
              className="w-full h-auto"
              priority
            />
          </div>
          <p className="text-[11px] text-[#9ca3af] mt-3 tracking-wide">
            The launch site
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
                Nobody needs another to-do app.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                <p>
                  It is the most crowded category in consumer software, and the
                  person most likely to download a new one has already
                  abandoned four. They are not looking for more features. They
                  left the last app because it wanted an account, or started
                  charging monthly, or moved their data to a server.
                </p>
                <p>
                  A feature list can&apos;t win that person. Every competitor
                  has the features, and the good ones have more.
                </p>
                <p>
                  What that person actually wants is a short list of promises
                  about what the software will never do to them — which is an
                  odd thing to build a homepage around, because it means
                  leading with absences.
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
                Put the absences above the headline.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                <p>
                  The first line on the page isn&apos;t the headline. It is{" "}
                  <span className="text-[#111110] font-normal">
                    For Mac · Free forever · No account, ever
                  </span>
                  , set small in mono and spaced out like a spec stamp. Three
                  qualifications, in the order that decides whether the rest of
                  the page is worth reading.
                </p>
                <p>
                  Then the promise, in type big enough to be the product
                  itself:{" "}
                  <span className="text-[#111110] font-normal">
                    Fly through your tasks. Every action, one key.
                  </span>{" "}
                  The second half turns indigo, because that half is the actual
                  differentiator — speed by keyboard, not another view.
                </p>
                <p>
                  And under the download button, a line most marketing sites
                  would cut: macOS 12+, Apple Silicon, ~25 MB, v1.0.0. To this
                  audience that reads as respect. It says the thing is small,
                  finished, and made by someone who assumes you know what a
                  version number means.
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
                You can&apos;t screenshot &ldquo;fast.&rdquo;
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base font-light">
                <p>
                  Speed is the entire pitch, and it is the one claim a static
                  page is worst at making. A list of shortcuts is a list of
                  homework. A video is someone else being fast.
                </p>
                <p>
                  The only honest demonstration is to hand over the keyboard —
                  so the case study does. Click the panel and drive it:{" "}
                  <kbd className="font-mono text-[13px] text-[#111110]">J</kbd>{" "}
                  and <kbd className="font-mono text-[13px] text-[#111110]">K</kbd>{" "}
                  to move, <kbd className="font-mono text-[13px] text-[#111110]">X</kbd>{" "}
                  to complete,{" "}
                  <kbd className="font-mono text-[13px] text-[#111110]">S</kbd> to
                  star, <kbd className="font-mono text-[13px] text-[#111110]">D</kbd>{" "}
                  to delete.
                </p>
                <p className="text-sm text-[#6b7280]">
                  Four keystrokes in, your hand hasn&apos;t moved. That feeling
                  is the product, and it takes about six seconds to transmit.
                </p>
              </div>
            </div>
            <div className="flex justify-center sm:justify-end">
              <KeyboardDemo />
            </div>
          </div>
        </div>
      </section>

      {/* Objections */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em] mb-10">
            The Download Decision
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-[300px_1fr] gap-8 sm:gap-16 items-start">
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-6">
                Four fears, answered before the button.
              </p>
              <p className="text-sm text-[#6b7280] leading-relaxed">
                A download is a small commitment with a long tail — installs,
                accounts, data, subscriptions. Every one of those doubts gets
                its answer above the fold, which is why the page can afford to
                be this short.
              </p>
            </div>
            <div className="border border-[#e7e5e4] rounded-lg overflow-hidden bg-white">
              {objections.map(({ fear, answer }, i) => (
                <div
                  key={fear}
                  className={`grid grid-cols-1 sm:grid-cols-[1fr_1.2fr] gap-2 sm:gap-8 px-5 sm:px-7 py-5 ${
                    i > 0 ? "border-t border-[#f0efed]" : ""
                  }`}
                >
                  <p className="text-sm font-semibold text-[#111110]">{fear}</p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "#4b5563" }}
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full mr-2.5 align-middle"
                      style={{ backgroundColor: INDIGO }}
                    />
                    {answer}
                  </p>
                </div>
              ))}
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
                Two typefaces, doing opposite jobs.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base font-light max-w-xl mb-10">
                <p>
                  A heavy grotesque carries the headline at a size that reads
                  as confidence rather than volume — and it splits across two
                  colors so the differentiator is legible even to someone
                  scrolling past.
                </p>
                <p>
                  Everything technical is set in mono: the eyebrow, the system
                  requirements, the shortcut keys. That contrast is the whole
                  identity. Mono says specification, and specification is what
                  this audience trusts. Indigo appears only on the thing you
                  press and the row you have selected — the same rule in the
                  app and on the page.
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
              <div className="rounded-lg overflow-hidden ring-1 ring-black/[0.06] bg-[#0A0A0A]">
                <Image
                  src="/case-studies/supertasks/hero-block.jpg"
                  alt="The SuperTasks hero: spec eyebrow, split headline, subhead, download, and requirements"
                  width={1537}
                  height={1438}
                  className="w-full h-auto"
                />
              </div>
              <p className="text-[11px] text-[#9ca3af] mt-3 tracking-wide">
                Spec stamp, promise, absences, download, requirements
              </p>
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
                A short page for a short decision.
              </p>
              <p className="text-[#374151] leading-relaxed text-base font-light mb-10 max-w-xl">
                One screen to decide, one button to act, and the technical
                detail a power user checks before installing anything —
                nothing else competing for the scroll.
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
      {/* TODO(ali): real numbers belong here if you have them — downloads,
          install-to-daily-use, App Store or Product Hunt placement.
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
                v1.0.0, 25 megabytes, and nothing to sign up for.
              </p>
              <p className="text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                The site makes the same trade the app does: it asks for a
                download instead of an email, and gives back four promises and
                a keyboard. For the person who has quit four task managers,
                that is a more persuasive offer than any feature comparison —
                and it takes one screen to make.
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
                Sometimes the product&apos;s best feature is a promise not to.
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
