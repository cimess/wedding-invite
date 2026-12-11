"use client";

import { useState } from "react";
import type { Guest, GuestSide } from "@/app/lib/guest";
import InvitationQR from "@/app/componet/invitation-qr";

type FilterOption = "all" | GuestSide;

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: "all", label: "All Guests" },
  { value: "bride", label: "Bride's List" },
  { value: "groom", label: "Groom's List" },
];

export default function InviteGuestList({ guests }: { guests: Guest[] }) {
  const [filter, setFilter] = useState<FilterOption>("all");

  const brideCount = guests.filter((g) => g.side === "bride").length;
  const groomCount = guests.filter((g) => g.side === "groom").length;

  const counts: Record<FilterOption, number> = {
    all: guests.length,
    bride: brideCount,
    groom: groomCount,
  };

  const filteredGuests =
    filter === "all"
      ? guests
      : guests.filter((guest) => guest.side === filter);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {FILTER_OPTIONS.map((option) => {
          const isActive = filter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setFilter(option.value)}
              className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wider transition ${
                isActive
                  ? "bg-[#34372f] text-white shadow-sm"
                  : "border border-[#d9d0be] bg-white text-[#736c5f] hover:bg-[#ece6d8] hover:text-[#34372f]"
              }`}
            >
              {option.label}{" "}
              <span
                className={`ml-1.5 rounded-full px-2 py-0.5 text-[10px] ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-[#f7f4ee] text-[#91754c]"
                }`}
              >
                {counts[option.value]}
              </span>
            </button>
          );
        })}
      </div>

      {filteredGuests.length === 0 ? (
        <div className="rounded-3xl border border-[#d9d0be] bg-white/90 p-12 text-center shadow-sm">
          <p className="font-serif text-xl text-[#2c2820]">
            No guests in this list yet
          </p>
          <p className="mt-2 text-sm text-[#736c5f]">
            Add guests to{" "}
            <code className="rounded bg-[#f7f4ee] px-1.5 py-0.5 text-xs text-[#91754c]">
              {filter === "groom" ? "groomGuests" : "brideGuests"}
            </code>{" "}
            in <code className="rounded bg-[#f7f4ee] px-1.5 py-0.5 text-xs">app/lib/guest.ts</code>.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredGuests.map((guest) => (
            <section
              key={guest.token}
              className="rounded-3xl border border-[#d9d0be] bg-white/90 p-6 md:p-8 shadow-sm backdrop-blur-sm"
            >
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#ece6d8] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#91754c] font-semibold">
                      Guest of Honour
                    </p>
                    <span className="rounded-full bg-[#f7f4ee] px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#736c5f] border border-[#e2d8c3]">
                      {guest.side === "bride" ? "Bride" : "Groom"}
                    </span>
                  </div>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#2c2820]">
                    {guest.name}
                  </h2>
                </div>
                <div className="rounded-full bg-[#f7f4ee] px-3.5 py-1 text-xs text-[#736c5f] border border-[#e2d8c3]">
                  Table:{" "}
                  <strong className="text-[#34372f]">
                    {guest.table || "Reserved Guest Area"}
                  </strong>
                </div>
              </div>

              <InvitationQR
                token={guest.token}
                guestName={guest.name}
                table={guest.table}
                seat={guest.seat}
              />
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
