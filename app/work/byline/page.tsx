import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Pipeline from "./Pipeline";

export const metadata: Metadata = {
  title: "Byline — Case Study | Brask Studio",
  description:
    "How Brask Studio positioned Byline — an AI writing tool sold to people who are sick of AI writing — by making the process visible instead of promising quality.",
};

const NAVY = "#0F1B2D";
const AMBER = "#D4854C";

const outcomes = [
  { label: "Pipeline", value: "6 specialized agents" },
  { label: "Promise", value: "Doesn't read like AI" },
  { label: "Proof", value: "The process, on screen" },
];

/** Sampled from the live site. */
const palette = [
  { hex: "#100F0B", name: "Ink black", role: "Page ground" },
  { hex: "#ECE8DF", name: "Paper cream", role: "Display type" },
  { hex: "#D4854C", name: "Amber", role: "Primary action" },
  { hex: "#7C9BB8", name: "Slate blue", role: "Research stage" },
  { hex: "#6FB994", name: "Sage", role: "Drafting stage" },
  { hex: "#88857E", name: "Warm gray", role: "Body copy" },
];

// TODO(ali): confirm scope — this is what the launch surface shows.
// Add or cut lines so it matches exactly what Brask Studio delivered.
const deliverables = [
  "Positioning against the AI-slop objection",
  "Marketing site design and build",
  "Naming and sequencing of the six stages",
  "Pipeline UI as the hero demonstration",
  "How it works, features, FAQ",
  "Responsive build, mobile-first",
];

export default function BylineCaseStudy() {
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
              SaaS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_380px] gap-10 sm:gap-20 items-end">
            <div>
              <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-[1.02] text-[#111110] mb-6">
                Byline
              </h1>
              <p className="text-lg sm:text-2xl text-[#374151] font-light leading-relaxed max-w-xl mb-7">
                An AI writing tool sold to the people most tired of AI writing —
                positioned on a visible process rather than another promise
                about quality.
              </p>
              <a
                href="https://bylineblogs.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6b7280] hover:text-[#111110] transition-colors"
              >
                Visit bylineblogs.com <ArrowUpRight className="w-3 h-3" />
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
          <div className="rounded-lg overflow-hidden ring-1 ring-black/[0.06] bg-[#100F0B]">
            <Image
              src="/portfolio/byline.jpeg"
              alt="The Byline launch site"
              width={1639}
              height={973}
              className="w-full h-auto"
              priority
            />
          </div>
          <p className="text-[11px] text-[#9ca3af] mt-3 tracking-wide">
            bylineblogs.com — the launch site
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
                &ldquo;AI writing tool&rdquo; is a negative signal now.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                <p>
                  Two years ago the category sold itself. Today the buyer has
                  read enough machine-written copy to recognize it in a
                  sentence, and the phrase arrives pre-loaded with everything
                  they don&apos;t want: filler, hedging, that flat competent
                  voice.
                </p>
                <p>
                  So the usual pitch — faster, cheaper, at scale — actively
                  hurts. The more volume a tool promises, the more the buyer
                  hears slop. And a claim like &ldquo;our output sounds
                  human&rdquo; is worth nothing, because every tool in the
                  category says it.
                </p>
                <p>
                  Which leaves one honest move: stop asserting the outcome and
                  show the method.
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
                Sell the process, and let the design carry the taste.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                <p>
                  The headline splits the promise in two.{" "}
                  <span className="text-[#111110] font-normal">
                    Articles that rank.
                  </span>{" "}
                  is the business outcome;{" "}
                  <span className="text-[#111110] font-normal">
                    Writing that sounds genuinely human.
                  </span>{" "}
                  is the fear being answered — and it lands in italic, because
                  the emphasis is the whole point.
                </p>
                <p>
                  Directly beneath it, the mechanism, counted:{" "}
                  <em className="not-italic text-[#111110]">
                    six specialized agents in sequence
                  </em>
                  . A number is a commitment. It implies stages you can name,
                  which is why the badge at the top of the page says 6-stage
                  writing pipeline rather than &ldquo;advanced AI.&rdquo;
                </p>
                <p>
                  Then the design does the part copy can&apos;t. A literary
                  serif on near-black, warm amber, generous space — the visual
                  register of a magazine rather than a generative-AI startup.
                  A page about writing has to look like it was made by someone
                  who reads.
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
                Six passes you can watch happen.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base font-light">
                <p>
                  One model writing one draft in one pass is exactly what the
                  buyer is afraid of. Six named stages — planning, research,
                  drafting, refining, humanizing, optimizing — describe a
                  process a person would recognize as editing.
                </p>
                <p>
                  So the stages became the product&apos;s primary interface,
                  not a progress spinner. You see the pipeline while it runs,
                  which converts a claim into an observation. It also sets an
                  expectation the tool can meet: this takes a minute, because
                  it is doing six things.
                </p>
                <p className="text-sm text-[#6b7280]">
                  That panel, rebuilt here. Run it and watch the stages resolve
                  one at a time.
                </p>
              </div>
            </div>
            <Pipeline />
          </div>
        </div>
      </section>

      {/* The category shift */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em] mb-10">
            The Shift
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#e7e5e4] border border-[#e7e5e4] rounded-lg overflow-hidden">
            <div className="bg-[#fafaf9] p-7 sm:p-9">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#9ca3af] mb-5">
                What the category says
              </p>
              <ul className="space-y-4">
                {[
                  "10x your content output",
                  "Blog posts in 30 seconds",
                  "Powered by advanced AI",
                  "Sounds human, we promise",
                  "Unlimited articles, one price",
                ].map((line) => (
                  <li
                    key={line}
                    className="text-sm text-[#9ca3af] leading-relaxed line-through decoration-[#e7e5e4]"
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-[#fafaf9] p-7 sm:p-9">
              <p
                className="text-[11px] uppercase tracking-[0.14em] mb-5"
                style={{ color: AMBER }}
              >
                What Byline says
              </p>
              <ul className="space-y-4">
                {[
                  "Articles that rank",
                  "Six specialized agents, in sequence",
                  "Write, refine, humanize, optimize",
                  "You watch each stage run",
                  "Writing that sounds genuinely human",
                ].map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 text-sm text-[#374151] leading-relaxed"
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: AMBER }}
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-xs text-[#6b7280] mt-5 max-w-2xl leading-relaxed">
            Same product category, opposite posture. The left column sells
            volume to someone worried about quality; the right sells method to
            someone worried about voice.
          </p>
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
                Made by someone who reads.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base font-light max-w-xl mb-10">
                <p>
                  Nearly every tool in this category ships the same look:
                  violet gradient, geometric sans, a sparkle icon. Matching it
                  would have put Byline in the pile it is arguing against.
                </p>
                <p>
                  Instead: a high-contrast literary serif with a true italic,
                  paper cream on near-black, and amber as the only saturated
                  color. The stage colors are the one place the palette opens
                  up — each pass gets its own hue so the pipeline reads as a
                  sequence of different work rather than one long load.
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
              <div className="rounded-lg overflow-hidden ring-1 ring-black/[0.06] bg-[#100F0B]">
                <Image
                  src="/case-studies/byline/hero-block.jpg"
                  alt="The Byline hero: pipeline badge, headline, subhead, and calls to action"
                  width={1197}
                  height={1049}
                  className="w-full h-auto"
                />
              </div>
              <p className="text-[11px] text-[#9ca3af] mt-3 tracking-wide">
                Badge, promise, mechanism, action — in that order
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
                A page that argues by showing its work.
              </p>
              <p className="text-[#374151] leading-relaxed text-base font-light mb-10 max-w-xl">
                The site and the product share one visual language, so the
                pipeline a visitor watches on the homepage is the same one they
                meet after signing up.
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
      {/* TODO(ali): real numbers belong here if you have them — signups,
          articles generated, conversion from the how-it-works section.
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
                A tool in a distrusted category, with a reason to be trusted.
              </p>
              <p className="text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                Byline ships with the least defensible claim in software — that
                its writing doesn&apos;t sound like software wrote it — and
                answers it the only way that works: by naming the six things it
                does and letting you watch them happen. The site earns the
                benefit of the doubt that the category has spent.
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
                When nobody believes the claim, show the method.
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
