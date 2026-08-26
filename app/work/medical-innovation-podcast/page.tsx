import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import AudienceSwitch from "./AudienceSwitch";

export const metadata: Metadata = {
  title: "The Medical Innovation Podcast — Case Study | Brask Studio",
  description:
    "How Brask Studio built a brand and web presence for a healthcare AI podcast — a site that books the next guest as well as it converts the next listener.",
};

const NAVY = "#0F1B2D";
const BRAND_NAVY = "#2B4684";

const outcomes = [
  { label: "Episodes published", value: "33" },
  { label: "Cadence", value: "Every two weeks" },
  { label: "Distribution", value: "Spotify + Apple Podcasts" },
];

/**
 * Sampled from the live site. Note how small the brand's own range is: the
 * page gives most of its color area to Spotify and Apple, so the identity has
 * to hold its own in the margins.
 */
const palette = [
  { hex: "#2B4684", name: "Deep navy", role: "Headline, section titles" },
  { hex: "#4177FF", name: "Signal blue", role: "Subscribe, primary buttons" },
  { hex: "#1E293B", name: "Ink", role: "Episode titles, counters" },
  { hex: "#63748E", name: "Slate", role: "Body copy" },
  { hex: "#F3F6FF", name: "Mist", role: "Secondary buttons, chips" },
  { hex: "#FAFBFF", name: "Paper", role: "Page ground" },
];

/** Read straight off the episode feed on the homepage. */
const episodes = [
  { date: "May 4", gap: "", length: "56m", title: "Reimagining Primary Care with Agentic AI", guest: "Lumeris" },
  { date: "Apr 20", gap: "14 days", length: "59m", title: "Listening Deeper: The AI Stethoscope Reimagined", guest: "Lapsi Health" },
  { date: "Apr 6", gap: "14 days", length: "52m", title: "From Scribe to AI Care Partner", guest: "Heidi" },
  { date: "Mar 23", gap: "14 days", length: "35m", title: "Diagnosing the Future of Transplant Medicine", guest: "Thermo Fisher" },
  { date: "Mar 9", gap: "14 days", length: "45m", title: "Bringing AI to the Bedside", guest: "UpToDate" },
  { date: "Mar 2", gap: "7 days", length: "50m", title: "Automating the Heart of Cardiology", guest: "iCardio.ai" },
];

// TODO(ali): confirm scope — this is what the launch surface shows.
// Add or cut lines so it matches exactly what Brask Studio delivered.
const deliverables = [
  "Brand identity and logo system",
  "Website design and build",
  "Spotify and Apple Podcasts integration",
  "Episode feed pulling live from the platforms",
  "Host and show positioning",
  "Social presence linked from the hero",
];

export default function PodcastCaseStudy() {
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
              Media
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_380px] gap-10 sm:gap-20 items-end">
            <div>
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] text-[#111110] mb-6 max-w-2xl">
                The Medical Innovation Podcast
              </h1>
              <p className="text-lg sm:text-2xl text-[#374151] font-light leading-relaxed max-w-xl mb-7">
                A healthcare AI show whose guest list runs from UpToDate to
                Thermo Fisher — and a site built to book the next guest as well
                as it converts the next listener.
              </p>
              <a
                href="https://medicalinnovationpod.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6b7280] hover:text-[#111110] transition-colors"
              >
                Visit medicalinnovationpod.com <ArrowUpRight className="w-3 h-3" />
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
              src="/portfolio/medicalinnovationpodcast.png"
              alt="The Medical Innovation Podcast website"
              width={1479}
              height={944}
              className="w-full h-auto"
              priority
            />
          </div>
          <p className="text-[11px] text-[#9ca3af] mt-3 tracking-wide">
            medicalinnovationpod.com — the homepage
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
                A podcast site has to close two different people at once.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                <p>
                  The obvious visitor is a listener deciding whether to spend an
                  hour. The visitor who matters more is the next guest — a
                  founder, a chief medical officer, or the communications person
                  who has to approve putting them on someone&apos;s show.
                </p>
                <p>
                  Most podcast sites are built only for the first person. A link
                  tree with cover art converts a listener fine, and tells a
                  guest&apos;s team nothing except that this is somebody&apos;s
                  side project. When the show is already booking Thermo Fisher
                  and UpToDate, that gap is expensive: the site is quietly
                  arguing against the guest list.
                </p>
                <p>
                  The brief, then, wasn&apos;t &ldquo;make a podcast
                  website.&rdquo; It was: make the show look like what it has
                  already proven itself to be.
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
                Let the guest list do the arguing.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base sm:text-lg font-light">
                <p>
                  The headline promises a subject rather than a show —{" "}
                  <span className="text-[#111110] font-normal">
                    Exploring the Future of Healthcare Innovation
                  </span>{" "}
                  — and the line beneath it narrows that to the specific thing
                  the episodes actually are: founders and innovators on AI in
                  healthcare.
                </p>
                <p>
                  Then the page gets out of the way. Half of the screen above
                  the fold is handed to a live Spotify player and a live Apple
                  Podcasts feed, so the episode roster — company names included
                  — is visible before a visitor scrolls, in the interface they
                  already trust.
                </p>
                <p>
                  And the episode count is set as a display number, not a stat
                  in a footer. Thirty-three episodes on a two-week cadence is
                  the hardest thing on the page to fake, which makes it the most
                  persuasive thing on the page.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three audiences — interactive */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em] mb-10">
            One Page, Three Audiences
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-[300px_1fr] gap-8 sm:gap-16 items-start">
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-6">
                Same homepage, three different jobs.
              </p>
              <p className="text-sm text-[#6b7280] leading-relaxed">
                Every element below is on the live page. Switch the visitor and
                the same layout has to answer a different question — which is
                the constraint the design was actually solving for.
              </p>
            </div>
            <AudienceSwitch />
          </div>
        </div>
      </section>

      {/* Guest ledger */}
      <section className="border-t border-[#e7e5e4] py-14 sm:py-24 px-6">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em] mb-10">
            The Ledger
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-[300px_1fr] gap-8 sm:gap-16 items-start">
            <div>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-6">
                A cadence you can check.
              </p>
              <p className="text-sm text-[#6b7280] leading-relaxed">
                The most recent run from the homepage feed — four of the five
                gaps exactly fourteen days. Read down the right column and the
                show&apos;s credibility argument makes itself, which is why the
                feed sits above the fold instead of on an episodes page.
              </p>
            </div>

            <div className="border border-[#e7e5e4] rounded-lg overflow-hidden bg-white">
              {episodes.map((ep, i) => (
                <div
                  key={ep.title}
                  className={`grid grid-cols-[64px_1fr_auto] sm:grid-cols-[90px_1fr_120px_56px] items-start sm:items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 ${
                    i > 0 ? "border-t border-[#f0efed]" : ""
                  }`}
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#9ca3af]">
                      {ep.date}
                    </p>
                    {ep.gap && (
                      <p className="text-[10px] text-[#c7cdd6] mt-0.5">
                        ↑ {ep.gap}
                      </p>
                    )}
                  </div>
                  <p className="text-sm text-[#374151] leading-snug">
                    {ep.title}
                  </p>
                  <p
                    className="text-sm font-semibold sm:text-right"
                    style={{ color: BRAND_NAVY }}
                  >
                    {ep.guest}
                  </p>
                  <p className="hidden sm:block text-[11px] text-[#9ca3af] text-right tabular-nums">
                    {ep.length}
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
                Designing around borrowed surfaces.
              </p>
              <div className="space-y-5 text-[#374151] leading-relaxed text-base font-light max-w-xl mb-10">
                <p>
                  The two biggest blocks of color on the homepage belong to
                  other companies: Spotify green-on-blue and Apple&apos;s gray
                  feed. That&apos;s the trade for live proof, and it means the
                  identity has to work in the space left over.
                </p>
                <p>
                  So the brand takes the left half and holds it with weight
                  rather than color — a heavy grotesque headline in deep navy,
                  set in four short lines, with a single saturated blue reserved
                  for actions. Everything else is near-white, which keeps the
                  embedded players reading as content instead of clutter.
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
                  src="/case-studies/podcast/players.jpg"
                  alt="Live Spotify player and Apple Podcasts episode feed embedded on the homepage"
                  width={1302}
                  height={1301}
                  className="w-full h-auto"
                />
              </div>
              <p className="text-[11px] text-[#9ca3af] mt-3 tracking-wide">
                Live embeds — the proof a screenshot can&apos;t imitate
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
                src="/case-studies/podcast/hero-block.jpg"
                alt="The podcast hero: headline, subhead, listen actions, and episode count"
                width={1272}
                height={1420}
                className="w-full h-auto"
              />
            </div>
            <div className="max-w-md">
              <p className="text-[11px] text-[#9ca3af] uppercase tracking-[0.18em] mb-6">
                Above the fold
              </p>
              <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-snug mb-8">
                Four moves, in the order belief is built.
              </p>
              <ol className="space-y-4">
                {[
                  "Subject before show — what the hour is about, not what it is",
                  "Scope — founders and innovators, AI in healthcare, said plainly",
                  "One primary action, then the two places people actually live",
                  "33 episodes, set as a display number, because tenure is the proof",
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
                A home the show can send people to.
              </p>
              <p className="text-[#374151] leading-relaxed text-base font-light mb-10 max-w-xl">
                One address that works as a listening page, a press kit, and a
                pitch — so booking a guest doesn&apos;t require explaining what
                the show is.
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
          listener growth since launch, guest bookings attributed to the site.
          Everything currently stated is verifiable from the live show. */}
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
                Thirty-three episodes in, and the guests keep getting bigger.
              </p>
              <p className="text-[#374151] leading-relaxed text-base sm:text-lg font-light mb-10">
                The show now runs a two-week cadence with a roster that includes
                UpToDate, Thermo Fisher, and a run of the more interesting
                healthcare AI companies being built right now — and it has one
                address that makes that record legible in about four seconds.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  "UpToDate",
                  "Thermo Fisher",
                  "Lumeris",
                  "Heidi",
                  "Lapsi Health",
                  "iCardio.ai",
                ].map((guest) => (
                  <span
                    key={guest}
                    className="text-xs font-semibold px-4 py-2 border border-[#e7e5e4] rounded-full text-[#374151] bg-white"
                  >
                    {guest}
                  </span>
                ))}
              </div>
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
                Your site is read by the people you want to work with, too.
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
