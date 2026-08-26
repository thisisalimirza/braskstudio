"use client";

import { useEffect, useState } from "react";

/**
 * Byline's six-stage pipeline, rebuilt. The product's whole answer to "won't
 * this read like AI slop" is that the work is visibly broken into named
 * stages, so the case study runs the stages rather than describing them.
 *
 * Stages 1–4 are read off the live product panel. Stages 5 and 6 are named
 * from the site's own subhead — write, refine, humanize, SEO-optimize.
 */

const AMBER = "#D4854C";
const INK = "#100F0B";

const stages = [
  { name: "Planning Your Article", note: "Outline, angle, target reader", color: "#D19559" },
  { name: "Gathering Research", note: "Sources and supporting detail", color: "#7C9BB8" },
  { name: "Writing First Draft", note: "The full piece, start to finish", color: "#6FB994" },
  { name: "Refining the Draft", note: "Structure, cuts, transitions", color: "#C78A5D" },
  { name: "Humanizing the Voice", note: "Cadence, idiom, the tells removed", color: "#9B8BC4" },
  { name: "Optimizing for Search", note: "Headings, terms, metadata", color: "#7C9BB8" },
];

const STAGE_MS = 1100;

export default function Pipeline() {
  const [running, setRunning] = useState(false);
  const [current, setCurrent] = useState(-1);

  const done = current >= stages.length;

  useEffect(() => {
    if (!running || done) return;
    const timer = setTimeout(() => setCurrent((n) => n + 1), STAGE_MS);
    return () => clearTimeout(timer);
  }, [running, current, done]);

  const active = running && !done;

  const start = () => {
    setCurrent(0);
    setRunning(true);
  };

  return (
    <div
      className="w-full rounded-2xl p-5 sm:p-6 ring-1 ring-white/[0.08]"
      style={{ backgroundColor: INK }}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 mb-5">
        <span className="w-2.5 h-2.5 rounded-full bg-[#E05C4A]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#E0A83E]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#5EB463]" />
        <span className="ml-3 text-[11px] font-mono text-white/25">
          bylineblogs.com
        </span>
      </div>

      <ul className="space-y-2.5 mb-5">
        {stages.map((stage, i) => {
          const state =
            current > i || done ? "done" : current === i ? "working" : "queued";
          return (
            <li
              key={stage.name}
              className="rounded-lg px-3.5 py-3 transition-colors duration-500"
              style={{
                backgroundColor:
                  state === "queued"
                    ? "rgba(255,255,255,0.02)"
                    : "rgba(255,255,255,0.045)",
              }}
            >
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-5 h-5 rounded-full text-[10px] font-semibold flex items-center justify-center flex-shrink-0 transition-colors duration-500"
                    style={{
                      backgroundColor:
                        state === "queued" ? "rgba(255,255,255,0.07)" : stage.color,
                      color: state === "queued" ? "rgba(255,255,255,0.35)" : INK,
                    }}
                  >
                    {i + 1}
                  </span>
                  <span
                    className="text-[13px] truncate transition-colors duration-500"
                    style={{
                      color:
                        state === "queued" ? "rgba(236,232,223,0.35)" : stage.color,
                    }}
                  >
                    {stage.name}
                  </span>
                </div>
                {state !== "queued" && (
                  <span
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full whitespace-nowrap"
                    style={{
                      color: state === "done" ? "rgba(236,232,223,0.5)" : AMBER,
                      backgroundColor:
                        state === "done"
                          ? "rgba(255,255,255,0.05)"
                          : "rgba(212,133,76,0.12)",
                    }}
                  >
                    {state === "done" ? "done ✓" : "working…"}
                  </span>
                )}
              </div>

              {/* Progress lines */}
              <div className="space-y-1.5 pl-[30px]">
                <Line
                  width="100%"
                  state={state}
                  color={stage.color}
                  delay="0ms"
                />
                <Line
                  width="72%"
                  state={state}
                  color={stage.color}
                  delay="120ms"
                />
              </div>
              <p
                className="text-[11px] mt-2 pl-[30px] transition-opacity duration-500"
                style={{
                  color: "rgba(236,232,223,0.35)",
                  opacity: state === "queued" ? 0.35 : 1,
                }}
              >
                {stage.note}
              </p>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={start}
          disabled={active}
          className="text-[13px] font-semibold px-4 py-2.5 rounded-lg transition-opacity disabled:opacity-45"
          style={{ backgroundColor: AMBER, color: INK }}
        >
          {active ? "Running…" : done ? "Run it again" : "✦ Run the pipeline"}
        </button>
        <span
          className="text-[11px] font-mono"
          style={{ color: "rgba(236,232,223,0.4)" }}
        >
          {done
            ? "6 / 6 stages"
            : active
              ? `${Math.min(current + 1, stages.length)} / ${stages.length} stages`
              : `${stages.length} stages`}
        </span>
      </div>

      {done && (
        <p
          className="text-[12px] leading-relaxed mt-4 pt-4 border-t border-white/[0.07]"
          style={{ color: "rgba(236,232,223,0.55)" }}
        >
          Six named passes, each visible while it runs. That is the whole
          argument against &ldquo;this will read like a machine wrote
          it&rdquo; — and it only works if you can watch it happen.
        </p>
      )}

    </div>
  );
}

function Line({
  width,
  state,
  color,
  delay,
}: {
  width: string;
  state: string;
  color: string;
  delay: string;
}) {
  return (
    <span
      className="block h-[5px] rounded-full transition-all duration-700 ease-out"
      style={{
        width: state === "queued" ? "28%" : width,
        transitionDelay: delay,
        backgroundColor:
          state === "queued"
            ? "rgba(255,255,255,0.06)"
            : state === "working"
              ? `${color}66`
              : "rgba(255,255,255,0.10)",
      }}
    />
  );
}
