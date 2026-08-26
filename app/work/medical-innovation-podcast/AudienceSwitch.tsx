"use client";

import { useState } from "react";

/**
 * A podcast site has no product to demo — its work is persuasion, and it runs
 * on three people at once. This switch walks the same page from each of their
 * points of view. Every element named here is on the live homepage.
 */

const NAVY = "#2B4684";
const BLUE = "#4177FF";

const audiences = [
  {
    key: "listener",
    tab: "A listener",
    question: "Is this worth an hour of my time?",
    beats: [
      {
        label: "Sees first",
        text: "Exploring the Future of Healthcare Innovation — a subject, not a format. The subhead narrows it to AI and the people building it.",
      },
      {
        label: "Believes because",
        text: "33 episodes, set large. Longevity is the one thing a new show cannot fake, so the number gets the same weight as the headline.",
      },
      {
        label: "Acts by",
        text: "Pressing play in the embedded player without leaving the page — or tapping through to Spotify or Apple, whichever they already use.",
      },
    ],
  },
  {
    key: "guest",
    tab: "A prospective guest",
    question: "Will this be a good use of my afternoon?",
    beats: [
      {
        label: "Sees first",
        text: "Who else has said yes: UpToDate, Thermo Fisher, Lumeris, Heidi, Lapsi Health, iCardio.ai. The guest list is the pitch.",
      },
      {
        label: "Believes because",
        text: "The episode titles read as conversations, not promotion — From Scribe to AI Care Partner, Bringing AI to the Bedside.",
      },
      {
        label: "Acts by",
        text: "Using Contact, which sits in the nav on every screen rather than at the bottom of an about page.",
      },
    ],
  },
  {
    key: "comms",
    tab: "Their comms team",
    question: "Is this legitimate enough to put our exec on?",
    beats: [
      {
        label: "Sees first",
        text: "A site that reads as an institution rather than a link tree — nav, sections, a real identity, hosts with names.",
      },
      {
        label: "Believes because",
        text: "Live platform embeds. A Spotify player and an Apple Podcasts feed pulling real episodes are the one proof no screenshot can imitate.",
      },
      {
        label: "Acts by",
        text: "Checking LinkedIn and Instagram, linked from the hero, and confirming the show exists off the site too.",
      },
    ],
  },
];

export default function AudienceSwitch() {
  const [active, setActive] = useState(0);
  const audience = audiences[active];

  return (
    <div className="w-full">
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Audience"
        className="flex flex-wrap gap-2 mb-8"
      >
        {audiences.map((a, i) => {
          const selected = i === active;
          return (
            <button
              key={a.key}
              role="tab"
              type="button"
              aria-selected={selected}
              onClick={() => setActive(i)}
              className="text-[13px] font-medium px-4 py-2 rounded-full border transition-colors"
              style={{
                backgroundColor: selected ? NAVY : "transparent",
                borderColor: selected ? NAVY : "#e7e5e4",
                color: selected ? "#ffffff" : "#6b7280",
              }}
            >
              {a.tab}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-[#e7e5e4] bg-white overflow-hidden">
        <div className="px-6 sm:px-8 py-6 border-b border-[#e7e5e4]">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#9ca3af] mb-2">
            Arrives asking
          </p>
          <p
            className="text-lg sm:text-xl font-bold tracking-tight"
            style={{ color: NAVY }}
          >
            {audience.question}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#e7e5e4]">
          {audience.beats.map((beat, i) => (
            <div key={beat.label} className="bg-white px-6 sm:px-8 py-6">
              <div className="flex items-center gap-2.5 mb-3">
                <span
                  className="w-5 h-5 rounded-full text-white text-[10px] flex items-center justify-center font-semibold flex-shrink-0"
                  style={{ backgroundColor: i === 2 ? BLUE : "#c7cdd6" }}
                >
                  {i + 1}
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#9ca3af]">
                  {beat.label}
                </span>
              </div>
              <p className="text-sm text-[#374151] leading-relaxed">
                {beat.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
