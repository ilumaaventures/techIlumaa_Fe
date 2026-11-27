import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { techTracks } from "../techData";

function normalizeTitle(title) {
  if (title === "PRODUCTS & PLATFORM DEVELOPMENT") {
    return "Products & Platform Development";
  }
  return title;
}

export default function TechTabFolder({ initialTrackId = null, showHeader = true }) {
  const [activeTabId, setActiveTabId] = useState(
    initialTrackId || techTracks[0].id
  );

  const activeIndex = techTracks.findIndex((track) => track.id === activeTabId);
  const activeTrack = activeIndex >= 0 ? techTracks[activeIndex] : techTracks[0];

  const handlePrevTab = () => {
    const prevIdx = (activeIndex - 1 + techTracks.length) % techTracks.length;
    setActiveTabId(techTracks[prevIdx].id);
  };

  const handleNextTab = () => {
    const nextIdx = (activeIndex + 1) % techTracks.length;
    setActiveTabId(techTracks[nextIdx].id);
  };

  const ActiveIcon = activeTrack.icon;

  return (
    <div className="w-full">
      {/* 1. Header */}
      {showHeader && (
        <div className="mb-8 mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-50/80 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600 shadow-xs mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
            <span>Technology &amp; Digital Solutions</span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-[2.35rem] xl:text-[2.6rem] lg:whitespace-nowrap leading-[1.15]">
            Building the{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Digital Foundation
            </span>{" "}
            for Modern Businesses
          </h2>
          <p className="mx-auto mt-3.5 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
            We deliver enterprise-grade technology solutions that enable organizations
            to innovate faster, operate smarter, and scale with confidence.
          </p>
        </div>
      )}

      {/* 2. Left-Right Split Layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6 items-start">
        {/* Left Column: Vertical Domain Selector */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 bg-slate-100/80 p-2 shadow-xs lg:sticky lg:top-24">
          <div className="flex flex-row gap-1.5 overflow-x-auto no-scrollbar lg:flex-col">
            {techTracks.map((track, idx) => {
              const isActive = track.id === activeTabId;
              const Icon = track.icon;

              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTabId(track.id)}
                  className={`group relative flex shrink-0 lg:w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-white text-slate-900 shadow-sm border border-slate-200/90"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/70 border border-transparent"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabPill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-50/80 via-cyan-50/40 to-white"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs transition-colors ${
                        isActive
                          ? "bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-xs"
                          : "bg-slate-200/80 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600"
                      }`}
                    >
                      <Icon size={15} />
                    </span>

                    <div className="min-w-0">
                      <div
                        className={`text-xs sm:text-[13px] truncate ${
                          isActive ? "font-bold text-slate-900" : "font-semibold text-slate-700"
                        }`}
                      >
                        {track.tabLabel}
                      </div>
                      <div className="hidden lg:block text-[11px] text-slate-400">
                        {String(idx + 1).padStart(2, "0")} &bull; {track.items.length} Modules
                      </div>
                    </div>
                  </div>

                  <ChevronRight
                    size={15}
                    className={`relative z-10 hidden lg:block shrink-0 transition-transform duration-200 ${
                      isActive
                        ? "text-blue-600 translate-x-0.5"
                        : "text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Track Detail Card */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrack.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_12px_36px_-10px_rgba(15,23,42,0.06)]"
            >
              {/* Top Accent Gradient Bar */}
              <div className={`h-1.5 w-full bg-gradient-to-r ${activeTrack.badgeColor}`} />

              <div className="p-5 sm:p-6 lg:p-7 flex flex-col gap-5">
                {/* Top Overview: Domain Intro */}
                <div className="border-b border-slate-100/90 pb-4">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 ring-1 ring-blue-200/60 shadow-xs">
                        <ActiveIcon size={18} />
                      </span>
                      <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight text-slate-900 leading-snug">
                        {normalizeTitle(activeTrack.title)}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-semibold text-blue-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                      {activeTrack.items.length} Modules Available
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs sm:text-[13px] font-semibold text-blue-700">
                    {activeTrack.subtitle}
                  </p>

                  {activeTrack.summary && (
                    <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-500">
                      {activeTrack.summary}
                    </p>
                  )}
                </div>

                {/* Specialized Modules Grid */}
                <div>
                  <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                    {activeTrack.label || "Specialized Capabilities & Modules"}
                  </h4>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {activeTrack.items.map((item) => (
                      <div
                        key={item}
                        className="group flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/40 px-3.5 py-2.5 transition-all duration-200 hover:border-blue-400/60 hover:bg-white hover:shadow-xs"
                      >
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                          <CheckCircle2 size={11} className="stroke-[2.2]" />
                        </div>
                        <span className="text-xs font-medium text-slate-800 group-hover:text-blue-950 transition-colors leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Track Navigation & Pagination */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevTab}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-xs transition-all hover:border-blue-300 hover:bg-slate-50 hover:text-blue-700 cursor-pointer"
                    >
                      <ArrowLeft size={12} />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextTab}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-xs transition-all hover:border-blue-300 hover:bg-slate-50 hover:text-blue-700 cursor-pointer"
                    >
                      <span>Next</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] font-semibold text-slate-400">
                      {String(activeIndex + 1).padStart(2, "0")} / 0{techTracks.length}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {techTracks.map((track, i) => (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => setActiveTabId(track.id)}
                          aria-label={`Jump to tab ${i + 1}`}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            i === activeIndex
                              ? "w-5 bg-gradient-to-r from-blue-600 to-cyan-500 shadow-xs"
                              : "w-1.5 bg-slate-200 hover:bg-slate-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
