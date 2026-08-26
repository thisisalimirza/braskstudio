"use client";

import { useEffect, useRef, useState } from "react";

/**
 * "Every action, one key." A product sold on keyboard speed can't be
 * demonstrated with a screenshot, so this is the real interaction: focus the
 * panel and drive the list from the keyboard. Key caps are clickable too, for
 * touch and for anyone who'd rather not guess.
 */

const INDIGO = "#5B6AFF";
const INK = "#0A0A0A";

type Task = { id: number; text: string; done: boolean; starred: boolean };

const initialTasks: Task[] = [
  { id: 1, text: "Draft the Q3 board update", done: false, starred: false },
  { id: 2, text: "Review Alvarez chart notes", done: false, starred: false },
  { id: 3, text: "Ship the pricing page copy", done: false, starred: false },
  { id: 4, text: "Call the venue about parking", done: true, starred: false },
  { id: 5, text: "Renew the malpractice policy", done: false, starred: false },
];

const keys = [
  { cap: "J", label: "Down" },
  { cap: "K", label: "Up" },
  { cap: "X", label: "Complete" },
  { cap: "S", label: "Star" },
  { cap: "D", label: "Delete" },
];

export default function KeyboardDemo() {
  const [tasks, setTasks] = useState(initialTasks);
  const [index, setIndex] = useState(0);
  const [lastKey, setLastKey] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lastKey) return;
    const timer = setTimeout(() => setLastKey(null), 500);
    return () => clearTimeout(timer);
  }, [lastKey]);

  const run = (key: string) => {
    setLastKey(key);
    const current = tasks[index];
    switch (key) {
      case "J":
        setIndex((i) => Math.min(i + 1, tasks.length - 1));
        break;
      case "K":
        setIndex((i) => Math.max(i - 1, 0));
        break;
      case "X":
        if (current)
          setTasks((t) =>
            t.map((task) =>
              task.id === current.id ? { ...task, done: !task.done } : task
            )
          );
        break;
      case "S":
        if (current)
          setTasks((t) =>
            t.map((task) =>
              task.id === current.id
                ? { ...task, starred: !task.starred }
                : task
            )
          );
        break;
      case "D":
        if (current) {
          setTasks((t) => t.filter((task) => task.id !== current.id));
          setIndex((i) => Math.max(0, Math.min(i, tasks.length - 2)));
        }
        break;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const key = e.key.toUpperCase();
    if (!keys.some((k) => k.cap === key)) return;
    e.preventDefault();
    run(key);
  };

  return (
    <div className="w-full max-w-md">
      <div
        ref={panelRef}
        tabIndex={0}
        role="application"
        aria-label="SuperTasks keyboard demonstration — press J, K, X, S or D"
        onKeyDown={onKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="rounded-2xl p-5 sm:p-6 ring-1 transition-all duration-200 outline-none"
        style={{
          backgroundColor: INK,
          boxShadow: focused
            ? `0 0 0 2px ${INDIGO}55, 0 16px 40px -16px rgba(10,10,10,0.5)`
            : "0 16px 40px -16px rgba(10,10,10,0.35)",
        }}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-base font-bold tracking-tight text-white">
            Today
          </span>
          <span className="text-[10px] font-mono text-white/35 tabular-nums">
            {tasks.filter((t) => !t.done).length} open
          </span>
        </div>

        <ul className="space-y-1 mb-5">
          {tasks.map((task, i) => {
            const selected = i === index;
            return (
              <li
                key={task.id}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors duration-150"
                style={{
                  backgroundColor: selected
                    ? "rgba(91,106,255,0.16)"
                    : "transparent",
                  boxShadow: selected ? `inset 2px 0 0 ${INDIGO}` : "none",
                }}
              >
                <span
                  className="w-4 h-4 rounded-[5px] border flex items-center justify-center flex-shrink-0 text-[9px] transition-colors duration-150"
                  style={{
                    borderColor: task.done ? INDIGO : "rgba(255,255,255,0.22)",
                    backgroundColor: task.done ? INDIGO : "transparent",
                    color: INK,
                  }}
                >
                  {task.done ? "✓" : ""}
                </span>
                <span
                  className="text-[13px] flex-1 truncate transition-colors duration-150"
                  style={{
                    color: task.done
                      ? "rgba(255,255,255,0.3)"
                      : "rgba(255,255,255,0.85)",
                    textDecoration: task.done ? "line-through" : "none",
                  }}
                >
                  {task.text}
                </span>
                {task.starred && (
                  <span className="text-[11px]" style={{ color: INDIGO }}>
                    ★
                  </span>
                )}
              </li>
            );
          })}
          {tasks.length === 0 && (
            <li className="text-[13px] text-white/30 px-3 py-6 text-center">
              Inbox zero. Reset below.
            </li>
          )}
        </ul>

        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.07]">
          {keys.map(({ cap, label }) => (
            <button
              key={cap}
              type="button"
              onClick={() => run(cap)}
              className="flex items-center gap-1.5 rounded-md px-2 py-1.5 transition-all duration-150"
              style={{
                backgroundColor:
                  lastKey === cap ? INDIGO : "rgba(255,255,255,0.05)",
                transform: lastKey === cap ? "translateY(1px)" : "none",
              }}
            >
              <kbd
                className="text-[10px] font-mono font-semibold"
                style={{ color: lastKey === cap ? INK : "rgba(255,255,255,0.8)" }}
              >
                {cap}
              </kbd>
              <span
                className="text-[10px]"
                style={{
                  color: lastKey === cap ? INK : "rgba(255,255,255,0.35)",
                }}
              >
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 px-1">
        <p className="text-[11px] text-[#9ca3af]">
          {focused
            ? "Listening — press J, K, X, S, D"
            : "Click the panel, then use your keyboard"}
        </p>
        <button
          type="button"
          onClick={() => {
            setTasks(initialTasks);
            setIndex(0);
          }}
          className="text-[11px] text-[#6b7280] hover:text-[#111110] transition-colors underline underline-offset-4 decoration-[#d6d3d1]"
        >
          Reset the list
        </button>
      </div>
    </div>
  );
}
