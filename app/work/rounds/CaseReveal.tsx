"use client";

import { useState } from "react";

/**
 * A working recreation of the Rounds case loop: clues reveal one at a time,
 * you commit to a diagnosis, points land. Same mechanic as the app, rebuilt
 * on the page so the case study can show the product instead of describing it.
 */

const BLUE = "#5B85D9";
const PURPLE = "#9A59B5";

const clues = [
  "Long-term smoker with progressive dyspnea",
  "Barrel-shaped chest on exam",
  "Decreased breath sounds bilaterally",
  "Hyperresonance to percussion",
  "Pink puffer presentation",
];

const ANSWER = "Emphysema (COPD)";

export default function CaseReveal() {
  const [revealed, setRevealed] = useState(1);
  const [answered, setAnswered] = useState(false);

  const allRevealed = revealed === clues.length;
  // Fewer clues used, more points — the trade the real game runs on.
  const points = answered ? 50 - (revealed - 1) * 10 : 0;

  return (
    <div className="rounded-2xl bg-white ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgba(17,24,40,0.04),0_12px_32px_-12px_rgba(17,24,40,0.12)] p-5 sm:p-6 max-w-md w-full">
      {/* App chrome */}
      <div className="flex items-center justify-between mb-4">
        <span
          className="text-base font-bold tracking-tight"
          style={{ color: PURPLE }}
        >
          Rounds
        </span>
        <div className="flex items-center gap-2">
          <span
            className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
            style={{ backgroundColor: "#DCE9FB", color: BLUE }}
          >
            Pulmonology
          </span>
          <span className="text-[11px] text-[#9ca3af] tabular-nums">
            {revealed}/{clues.length}
          </span>
        </div>
      </div>

      <p className="text-[11px] uppercase tracking-[0.14em] text-[#9ca3af] mb-3">
        Clinical clues
      </p>

      <ul className="space-y-2 mb-5">
        {clues.map((clue, i) => {
          const shown = i < revealed;
          return (
            <li
              key={clue}
              className="flex items-start gap-3 rounded-lg border-l-[3px] px-3 py-2.5 transition-colors duration-500 ease-out"
              style={{
                backgroundColor: shown ? "#EDF6FF" : "#F5F5F4",
                borderLeftColor: shown ? BLUE : "transparent",
              }}
            >
              <span
                className="mt-[1px] w-5 h-5 rounded-full text-white text-[10px] font-semibold flex items-center justify-center flex-shrink-0 transition-colors duration-500"
                style={{ backgroundColor: shown ? BLUE : "#D6D3D1" }}
              >
                {i + 1}
              </span>
              {shown ? (
                <span className="text-[13px] text-[#1f2937] leading-snug">
                  {clue}
                </span>
              ) : (
                <span className="flex-1 pt-[7px]">
                  <span className="block h-[6px] w-[70%] rounded-full bg-[#E7E5E4]" />
                </span>
              )}
            </li>
          );
        })}
      </ul>

      {answered ? (
        <div className="rounded-lg p-4" style={{ backgroundColor: "#F3F9F4" }}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] uppercase tracking-[0.14em] text-[#15803d]">
              Diagnosis
            </span>
            <span
              className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: "#FDF0DC", color: "#B45309" }}
            >
              +{points} pts
            </span>
          </div>
          <p className="text-base font-bold tracking-tight text-[#111827] mb-3">
            {ANSWER}
          </p>
          <p className="text-[12px] text-[#4b5563] leading-relaxed mb-4">
            Fewer clues used, more points earned. That trade — commit early or
            keep reading — is the whole reason the format works as a game.
          </p>
          <button
            type="button"
            onClick={() => {
              setRevealed(1);
              setAnswered(false);
            }}
            className="text-[12px] font-medium text-[#6b7280] hover:text-[#111110] transition-colors underline underline-offset-4 decoration-[#d6d3d1]"
          >
            Run the case again
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              allRevealed
                ? setAnswered(true)
                : setRevealed((n) => Math.min(n + 1, clues.length))
            }
            className="flex-1 text-white text-[13px] font-semibold px-4 py-2.5 rounded-full transition-opacity hover:opacity-90"
            style={{
              backgroundImage: `linear-gradient(90deg, ${BLUE}, ${PURPLE})`,
            }}
          >
            {allRevealed ? "Enter diagnosis" : "Reveal next clue"}
          </button>
          {!allRevealed && (
            <button
              type="button"
              onClick={() => setAnswered(true)}
              className="text-[13px] font-semibold px-4 py-2.5 rounded-full border border-[#e7e5e4] text-[#6b7280] hover:text-[#111110] hover:border-[#d1cfcd] transition-colors whitespace-nowrap"
            >
              Answer now
            </button>
          )}
        </div>
      )}
    </div>
  );
}
