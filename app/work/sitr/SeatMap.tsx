"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * The Sitr seat map, rebuilt: open seats are takeable, your pick is held in
 * terracotta, and the room keeps filling while you decide. Same states and
 * layout as the product — six seats a table, five across and one below.
 */

const TERRACOTTA = "#C45D3C";
const INK = "#2E2E2E";
const SAND = "#E3DED6";
const CREAM = "#F7F5F1";
const SAGE = "#7E8B7A";

const TABLES = 6;
const SEATS_PER_TABLE = 6;

// Seeded from the live product screenshot so the first paint is deterministic.
const INITIAL_TAKEN = [
  [0, 1, 4],
  [1, 2, 5],
  [2, 3],
  [0, 3, 4],
  [1, 4, 5],
  [0, 1, 2],
];

const seatId = (table: number, seat: number) => `${table}-${seat}`;

const initialTaken = () =>
  new Set(
    INITIAL_TAKEN.flatMap((seats, table) =>
      seats.map((seat) => seatId(table, seat))
    )
  );

export default function SeatMap() {
  const [taken, setTaken] = useState<Set<string>>(initialTaken);
  const [mine, setMine] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Other guests keep picking while you decide — this is the part a
  // spreadsheet can't do, so the demo has to show it happening.
  useEffect(() => {
    const timer = setInterval(() => {
      setTaken((current) => {
        if (current.size >= TABLES * SEATS_PER_TABLE - 8) return current;
        const open: string[] = [];
        for (let t = 0; t < TABLES; t++) {
          for (let s = 0; s < SEATS_PER_TABLE; s++) {
            const id = seatId(t, s);
            if (!current.has(id) && id !== mine) open.push(id);
          }
        }
        if (open.length === 0) return current;
        const next = new Set(current);
        next.add(open[Math.floor(Math.random() * open.length)]);
        return next;
      });
    }, 2800);
    return () => clearInterval(timer);
  }, [mine]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const pick = useCallback((table: number, seat: number) => {
    const id = seatId(table, seat);
    setMine(id);
    setToast(`Table ${table + 1}, Seat ${seat + 1}`);
  }, []);

  const reset = () => {
    setTaken(initialTaken());
    setMine(null);
    setToast(null);
  };

  return (
    <div className="w-full max-w-md">
      <div
        className="relative rounded-2xl ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgba(29,27,28,0.04),0_16px_40px_-16px_rgba(29,27,28,0.18)] p-5 sm:p-6"
        style={{ backgroundColor: CREAM }}
      >
        {/* Confirmation toast */}
        <div
          aria-live="polite"
          className={`absolute -top-7 right-0 sm:-right-5 z-10 flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 shadow-[0_8px_24px_-8px_rgba(29,27,28,0.25)] transition-all duration-300 ${
            toast
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-1 pointer-events-none"
          }`}
        >
          <span
            className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[11px]"
            style={{ backgroundColor: SAGE }}
          >
            ✓
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold text-[#1D1B1C]">
              Seat confirmed
            </span>
            <span className="block text-[11px] text-[#6b7280]">
              {toast ?? " "}
            </span>
          </span>
        </div>

        {/* Event header */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.14em] mb-1.5"
              style={{ color: TERRACOTTA }}
            >
              March 15, 2026
            </p>
            <p className="text-lg font-semibold tracking-tight text-[#1D1B1C]">
              Spring Gala
            </p>
            <p className="text-[13px] text-[#6b7280]">
              The Grand Ballroom • 7:00 PM
            </p>
          </div>
          <span
            className="flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full text-[#4b5563]"
            style={{ backgroundColor: "#E7E9E6" }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: SAGE }}
            />
            Live
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-5">
          {Array.from({ length: TABLES }, (_, table) => (
            <div
              key={table}
              className="rounded-lg px-3 py-3 border"
              style={{ borderColor: SAND, backgroundColor: "#FBFAF8" }}
            >
              <p className="text-[11px] text-[#6b7280] text-center mb-2">
                Table {table + 1}
              </p>
              <div className="flex justify-center gap-1.5 mb-1.5">
                {Array.from({ length: 5 }, (_, seat) => (
                  <Seat
                    key={seat}
                    table={table}
                    seat={seat}
                    taken={taken.has(seatId(table, seat))}
                    isMine={mine === seatId(table, seat)}
                    onPick={pick}
                  />
                ))}
              </div>
              <div className="flex justify-center">
                <Seat
                  table={table}
                  seat={5}
                  taken={taken.has(seatId(table, 5))}
                  isMine={mine === seatId(table, 5)}
                  onPick={pick}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          className="flex items-center justify-center gap-5 pt-4 border-t"
          style={{ borderColor: SAND }}
        >
          <Key color="#FFFFFF" border={SAND} label="Open" />
          <Key color={TERRACOTTA} label="Your seat" />
          <Key color={INK} label="Taken" />
        </div>
      </div>

      <div className="flex items-center justify-between mt-3 px-1">
        <p className="text-[11px] text-[#9ca3af]">
          Other guests are picking while you decide.
        </p>
        <button
          type="button"
          onClick={reset}
          className="text-[11px] text-[#6b7280] hover:text-[#111110] transition-colors underline underline-offset-4 decoration-[#d6d3d1]"
        >
          Reset the room
        </button>
      </div>
    </div>
  );
}

function Seat({
  table,
  seat,
  taken,
  isMine,
  onPick,
}: {
  table: number;
  seat: number;
  taken: boolean;
  isMine: boolean;
  onPick: (table: number, seat: number) => void;
}) {
  const label = `Table ${table + 1}, Seat ${seat + 1}`;

  if (taken && !isMine) {
    return (
      <span
        aria-label={`${label} — taken`}
        className="w-[18px] h-[18px] rounded-full"
        style={{ backgroundColor: INK }}
      />
    );
  }

  return (
    <button
      type="button"
      aria-label={isMine ? `${label} — your seat` : `Take ${label}`}
      onClick={() => onPick(table, seat)}
      // Visually 18px like the product; the hit area is padded out for thumbs.
      className="relative w-[18px] h-[18px] rounded-full border transition-all duration-200 hover:scale-110 cursor-pointer after:absolute after:-inset-2 after:content-['']"
      style={{
        backgroundColor: isMine ? TERRACOTTA : "#FFFFFF",
        borderColor: isMine ? TERRACOTTA : SAND,
      }}
    />
  );
}

function Key({
  color,
  border,
  label,
}: {
  color: string;
  border?: string;
  label: string;
}) {
  return (
    <span className="flex items-center gap-1.5 text-[11px] text-[#6b7280]">
      <span
        className="w-3 h-3 rounded-full border"
        style={{ backgroundColor: color, borderColor: border ?? color }}
      />
      {label}
    </span>
  );
}
