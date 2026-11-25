"use client";

import React, { useState } from "react";
import { CORPORATE_CLIENTS, type ClientItem } from "@/data/company";
import { StaggerGroup, StaggerItem } from "./MotionPrimitives";

const SECTORS: Array<"All" | ClientItem["sector"]> = [
  "All",
  "IT & Technology",
  "Healthcare & Lifesciences",
  "BFSI & Consulting",
  "Manufacturing & Industrial",
  "Government & Public Sector",
  "Mobility & Enterprise",
];

export function ClientsGrid() {
  const [selectedSector, setSelectedSector] =
    useState<(typeof SECTORS)[number]>("All");

  const filtered =
    selectedSector === "All"
      ? CORPORATE_CLIENTS
      : CORPORATE_CLIENTS.filter((c) => c.sector === selectedSector);

  return (
    <div className="space-y-10">
      {/* Sector Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {SECTORS.map((sector) => {
          const active = selectedSector === sector;
          return (
            <button
              key={sector}
              type="button"
              onClick={() => setSelectedSector(sector)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                active
                  ? "bg-brand-red text-white shadow-sm"
                  : "bg-soft-grey text-charcoal hover:bg-navy-900 hover:text-white"
              }`}
            >
              {sector}
            </button>
          );
        })}
      </div>

      {/* Responsive Client Grid */}
      <StaggerGroup
        key={selectedSector}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
      >
        {filtered.map((client) => (
          <StaggerItem
            key={client.name}
            className="group flex flex-col items-center justify-center rounded-2xl border border-navy-900/10 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-navy-900/25 hover:shadow-lg grayscale hover:grayscale-0"
          >
            <div
              className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl text-white font-display text-sm font-extrabold shadow-sm transition-transform group-hover:scale-105"
              style={{ backgroundColor: client.accent }}
            >
              {client.name
                .split(" ")
                .slice(0, 2)
                .map((w) => w[0])
                .join("")
                .toUpperCase()}
            </div>
            <h3 className="font-display text-sm sm:text-base font-bold text-navy-900">
              {client.name}
            </h3>
            <span className="mt-1.5 rounded-full bg-soft-grey px-2.5 py-0.5 text-[10px] font-semibold text-charcoal/75">
              {client.sector}
            </span>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}
