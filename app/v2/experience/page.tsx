"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Code2, ChevronLeft, ChevronRight, BriefcaseBusiness, CheckCircle2, Layers, Workflow, Database, Activity, Zap } from "lucide-react";
import { SiGit, SiGithub, SiIntellijidea, SiCloudflare, SiNodedotjs } from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { TbBrandAws } from "react-icons/tb";
import { V2Navbar } from "../_components/V2Navbar";
import { EXPERIENCE_CONSTS } from "@/lib/constants/experience";
import { skillSections } from "../landing/constants";
import type { IconComponent } from "@/lib/content/icons";

function resolveTechBadge(techName: string): { icon: IconComponent; color: string } {
  const normalized = techName.toLowerCase().replace(/[^a-z0-9]/g, "");

  if (normalized === "git") return { icon: SiGit, color: "text-orange-500" };
  if (normalized === "github") return { icon: SiGithub, color: "text-white" };
  if (normalized === "aws") return { icon: TbBrandAws, color: "text-amber-400" };
  if (normalized === "awscdk") return { icon: TbBrandAws, color: "text-amber-300" };
  if (normalized === "awslambda") return { icon: Zap, color: "text-amber-500" };
  if (normalized === "cloudflare") return { icon: SiCloudflare, color: "text-orange-400" };
  if (normalized === "cloudwatch") return { icon: Activity, color: "text-rose-400" };
  if (normalized === "dynamodb") return { icon: Database, color: "text-sky-400" };
  if (normalized === "nodejs") return { icon: SiNodedotjs, color: "text-emerald-500" };
  if (normalized === "java") return { icon: FaJava, color: "text-amber-500" };
  if (normalized === "javacollections") return { icon: Layers, color: "text-amber-400" };
  if (normalized === "javastreams") return { icon: Workflow, color: "text-sky-400" };
  if (normalized === "intellijidea" || normalized === "intellij") {
    return { icon: SiIntellijidea, color: "text-rose-400" };
  }

  for (const section of skillSections) {
    for (const skill of section.skills) {
      const skillNorm = skill.name.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (
        skillNorm === normalized ||
        (normalized === "reactjs" && skillNorm === "react") ||
        (normalized === "tailwindcss" && skillNorm === "tailwindcss") ||
        (normalized === "microsoftazure" && skillNorm.includes("azure"))
      ) {
        return { icon: skill.icon, color: skill.color };
      }
    }
  }

  return { icon: Code2, color: "text-rose-500" };
}

function formatMonthYear(dateStr: string): string {
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0].slice(0, 3)} ${parts[parts.length - 1]}`;
  }
  return dateStr;
}

export default function V2ExperiencePage() {
  const [selectedExpIdx, setSelectedExpIdx] = useState(0);
  const [hoveredExpIdx, setHoveredExpIdx] = useState<number | null>(null);
  const [mobileGalleryIdx, setMobileGalleryIdx] = useState(0);
  const [modalImage, setModalImage] = useState<string | null>(null);
  const [isTimelineModalOpen, setIsTimelineModalOpen] = useState(false);

  const activeExperience = EXPERIENCE_CONSTS[selectedExpIdx] ?? EXPERIENCE_CONSTS[0];
  const images = activeExperience?.images ?? [];
  const activeMobileImage = images[mobileGalleryIdx] ?? images[0];
  const hasAnyHover = hoveredExpIdx !== null;

  const handleSelectExperience = (idx: number) => {
    setSelectedExpIdx(idx);
    setMobileGalleryIdx(0);
    setModalImage(null);
    setIsTimelineModalOpen(false);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const techBadges = useMemo(() => {
    return (activeExperience?.technologies ?? []).map((tech) => ({
      name: tech,
      ...resolveTechBadge(tech),
    }));
  }, [activeExperience]);

  return (
    <main className="relative flex flex-col items-center w-full min-h-screen bg-neutral-950 text-slate-100 overflow-x-clip selection:bg-rose-500/30 selection:text-white">
      <div className="relative z-20 w-full">
        <V2Navbar />
      </div>

      {/* Full-Bleed Rounded Image Modal (Full Color on Click) */}
      <AnimatePresence>
        {modalImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setModalImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl aspect-[16/10] sm:aspect-auto sm:h-[75vh] rounded-3xl overflow-hidden bg-neutral-950 border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalImage(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/65 hover:bg-black/90 text-white border border-white/15 backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Close image modal"
              >
                <X className="w-5 h-5" />
              </button>
              <Image
                src={modalImage}
                alt={`${activeExperience?.company_name ?? "Experience"} full view`}
                fill
                sizes="(max-width: 1024px) 95vw, 900px"
                className="object-cover"
                priority
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile/Tablet Scrollable Full Timeline Modal */}
      <AnimatePresence>
        {isTimelineModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 lg:hidden"
            onClick={() => setIsTimelineModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md max-h-[75vh] rounded-2xl bg-neutral-950/95 border border-white/15 backdrop-blur-md p-5 sm:p-6 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 shrink-0">
                <h3 className="text-base font-bold text-white tracking-tight">
                  Career Timeline
                </h3>
                <button
                  type="button"
                  onClick={() => setIsTimelineModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-neutral-900 rounded-md transition-colors cursor-pointer"
                  aria-label="Close timeline modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto pr-1 flex flex-col">
                {[...EXPERIENCE_CONSTS]
                  .map((exp, idx) => ({ exp, idx }))
                  .reverse()
                  .map(({ exp, idx }, listPos, arr) => {
                    const isSelected = selectedExpIdx === idx;
                    const isLast = listPos === arr.length - 1;
                    const monthYear = formatMonthYear(exp.start_date);

                    return (
                      <button
                        key={exp.id}
                        type="button"
                        onClick={() => handleSelectExperience(idx)}
                        className={`group relative flex items-start gap-3 text-left cursor-pointer ${
                          isLast ? "pb-0" : "pb-6"
                        }`}
                      >
                        <span
                          className={`w-14 shrink-0 text-right font-mono text-[11px] uppercase tracking-wider pt-1 transition-colors ${
                            isSelected ? "text-rose-500 font-bold" : "text-slate-500"
                          }`}
                        >
                          {monthYear}
                        </span>

                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="absolute left-[73px] top-3 bottom-0 w-px bg-white/15"
                          />
                        )}

                        <span
                          aria-hidden="true"
                          className={`relative z-10 mt-1.5 w-[11px] h-[11px] rounded-full shrink-0 transition-all ${
                            isSelected
                              ? "bg-rose-600 ring-4 ring-rose-600/20 shadow-[0_0_12px_rgba(225,29,72,0.55)]"
                              : "bg-neutral-800 border border-white/25"
                          }`}
                        />

                        <div className="flex flex-col min-w-0 pl-1">
                          <span
                            className={`text-sm leading-snug ${
                              isSelected ? "text-white font-bold" : "text-slate-300 font-medium"
                            }`}
                          >
                            {exp.company_name}
                          </span>
                          <span
                            className={`font-mono text-[11px] mt-0.5 ${
                              isSelected ? "text-rose-500" : "text-slate-500"
                            }`}
                          >
                            {exp.role}
                          </span>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full px-8 md:px-12 py-10 sm:py-16 flex flex-col gap-8 sm:gap-12">
        {/* ROW 1: Editorial Split-Color Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full flex flex-col md:flex-row md:items-start md:justify-between gap-6"
        >
          <div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Career <span className="text-rose-600">Experience</span>
            </h1>
          </div>
          <p className="text-sm sm:text-base text-slate-400 font-normal leading-relaxed md:text-right max-w-sm sm:max-w-md">
            Production backend engineering, cloud infrastructure, and DevOps
            delivery across teams and live systems.
          </p>
        </motion.div>

        {/* ROW 2: 30 / 70 Master-Detail Career Progression Split */}
        <section className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Mobile/Tablet (<1024px): Open Horizontal Single-Point Timeline (DATE above, Dot+Line+Arrows middle, ROLE+COMPANY below) */}
          <div className="lg:hidden flex flex-col items-center gap-2 py-2">
            <div className="w-full flex items-center gap-3">
              {/* Left Arrow (Older Role) */}
              <button
                type="button"
                disabled={selectedExpIdx === EXPERIENCE_CONSTS.length - 1}
                onClick={() => {
                  if (selectedExpIdx < EXPERIENCE_CONSTS.length - 1) {
                    handleSelectExperience(selectedExpIdx + 1);
                  }
                }}
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-neutral-900 disabled:opacity-25 disabled:hover:text-slate-400 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
                aria-label="Earlier experience"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Center Timeline Track + Tap-for-Modal Node */}
              <button
                type="button"
                onClick={() => setIsTimelineModalOpen(true)}
                className="flex-1 min-w-0 flex flex-col items-center gap-2.5 cursor-pointer group"
                aria-label="Open full career timeline"
              >
                {/* DATE above dot */}
                <span className="font-mono text-xs uppercase tracking-wider text-rose-500 font-bold">
                  {activeExperience ? formatMonthYear(activeExperience.start_date) : ""}
                </span>

                {/* Horizontal Line + Center Dot */}
                <div className="w-full flex items-center">
                  <span className="flex-1 h-px bg-white/15" aria-hidden="true" />
                  <span className="w-3 h-3 rounded-full bg-rose-600 ring-4 ring-rose-600/20 shadow-[0_0_12px_rgba(225,29,72,0.55)] shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="flex-1 h-px bg-white/15" aria-hidden="true" />
                </div>

                {/* ROLE + COMPANY below dot */}
                <div className="flex flex-col items-center text-center max-w-full px-2">
                  <span className="text-sm sm:text-base font-bold text-white leading-snug">
                    {activeExperience?.role}
                  </span>
                  <span className="text-xs sm:text-sm text-slate-400 mt-0.5">
                    {activeExperience?.company_name}
                  </span>
                </div>
              </button>

              {/* Right Arrow (Newer Role) */}
              <button
                type="button"
                disabled={selectedExpIdx === 0}
                onClick={() => {
                  if (selectedExpIdx > 0) {
                    handleSelectExperience(selectedExpIdx - 1);
                  }
                }}
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-neutral-900 disabled:opacity-25 disabled:hover:text-slate-400 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
                aria-label="Newer experience"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <span className="font-mono text-[10px] text-slate-500 mt-1">
              Tap timeline to view all
            </span>
          </div>

          {/* Desktop (1024px+): Vertical Connected Timeline Spine */}
          <aside className="hidden lg:flex lg:col-span-3 lg:sticky lg:top-28 flex-col">
            <div className="relative flex flex-col">
              {EXPERIENCE_CONSTS.map((exp, idx) => {
                const isSelected = selectedExpIdx === idx;
                const isHovered = hoveredExpIdx === idx;
                const isFocused = isHovered || (!hasAnyHover && isSelected);
                const isLast = idx === EXPERIENCE_CONSTS.length - 1;
                const monthYear = formatMonthYear(exp.start_date);

                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => handleSelectExperience(idx)}
                    onMouseEnter={() => setHoveredExpIdx(idx)}
                    onMouseLeave={() => setHoveredExpIdx(null)}
                    className={`group relative flex items-start gap-3 text-left transition-opacity duration-300 cursor-pointer ${
                      isLast ? "pb-0" : "pb-7"
                    } ${hasAnyHover && !isHovered ? "opacity-40" : "opacity-100"}`}
                  >
                    {/* Month + Year Stamp */}
                    <span
                      className={`w-14 shrink-0 text-right font-mono text-[11px] uppercase tracking-wider pt-1 select-none transition-colors ${
                        isFocused ? "text-rose-500 font-bold" : "text-slate-500"
                      }`}
                    >
                      {monthYear}
                    </span>

                    {/* Vertical Connecting Line */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute left-[73px] top-3 bottom-0 w-px bg-white/15"
                      />
                    )}

                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`relative z-10 mt-1.5 w-[11px] h-[11px] rounded-full shrink-0 transition-all duration-300 ${
                        isFocused
                          ? "bg-rose-600 ring-4 ring-rose-600/20 shadow-[0_0_12px_rgba(225,29,72,0.55)]"
                          : "bg-neutral-800 border border-white/25 group-hover:bg-slate-400"
                      }`}
                    />

                    {/* Company & Role */}
                    <div className="flex flex-col min-w-0 pl-1">
                      <span
                        className={`text-sm sm:text-base leading-snug transition-colors ${
                          isSelected
                            ? "text-white font-bold"
                            : "text-slate-300 group-hover:text-white font-medium"
                        }`}
                      >
                        {exp.company_name}
                      </span>
                      <span
                        className={`font-mono text-[11px] mt-0.5 transition-colors ${
                          isFocused ? "text-rose-500" : "text-slate-500"
                        }`}
                      >
                        {exp.role}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right 70% (lg:col-span-9): Active Experience Detail */}
          <div className="lg:col-span-9 flex flex-col">
            {activeExperience && (
              <motion.div
                key={activeExperience.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full flex flex-col gap-14"
              >
                {/* Role Header, Skill Badges, 3 Cards/Gallery & Summary */}
                <div className="flex flex-col gap-7">
                  <div>
                    <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
                      <BriefcaseBusiness className="w-6 h-6 sm:w-8 sm:h-8 text-rose-600 shrink-0" />
                      <span>{activeExperience.role}</span>
                    </h2>
                    <p className="text-base sm:text-lg text-slate-400 mt-1">
                      {activeExperience.company_name}, {activeExperience.start_date} &ndash; {activeExperience.finish_date}
                    </p>
                  </div>

                  {/* Gray Skill Badges with Colored Icons */}
                  {techBadges.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {techBadges.map(({ name, icon: Icon, color }) => (
                        <div
                          key={name}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-900/80 hover:bg-neutral-900 text-slate-300 hover:text-white transition-all duration-200 select-none group/badge shadow-sm cursor-default"
                        >
                          <Icon
                            className={`w-5 h-5 ${color} group-hover/badge:scale-110 transition-transform duration-200 shrink-0`}
                          />
                          <span className="text-sm font-mono tracking-wide">{name}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Desktop/Tablet: 3 Image Cards (Grayscale until clicked) + Tooltip */}
                  {images.length > 0 && (
                    <div className="hidden sm:flex flex-col gap-2.5 pt-1">
                      <div className="grid grid-cols-3 gap-5">
                        {images.slice(0, 3).map((img, idx) => (
                          <button
                            key={img}
                            type="button"
                            onClick={() => setModalImage(img)}
                            className="group relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 hover:border-white/25 transition-all duration-300 hover:scale-[1.02] cursor-pointer"
                            aria-label={`View ${activeExperience.company_name} image ${idx + 1}`}
                          >
                            <Image
                              src={img}
                              alt={`${activeExperience.company_name} snapshot ${idx + 1}`}
                              fill
                              sizes="(max-width: 1024px) 33vw, 22vw"
                              className="object-cover grayscale contrast-100 brightness-90 group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                          </button>
                        ))}
                      </div>
                      <span className="font-mono text-[11px] text-slate-500">
                        Click any card to view full-color photo
                      </span>
                    </div>
                  )}

                  {/* Mobile (<640px): Gallery with Vertically Centered Red Chevron Buttons + Dot Indicators + Tooltip */}
                  {images.length > 0 && activeMobileImage && (
                    <div className="flex flex-col sm:hidden pt-1">
                      <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-neutral-900 border border-white/10">
                        <button
                          type="button"
                          onClick={() => setModalImage(activeMobileImage)}
                          className="relative w-full h-full block cursor-pointer"
                          aria-label={`View ${activeExperience.company_name} image ${mobileGalleryIdx + 1}`}
                        >
                          <Image
                            src={activeMobileImage}
                            alt={`${activeExperience.company_name} snapshot ${mobileGalleryIdx + 1}`}
                            fill
                            sizes="100vw"
                            className="object-cover grayscale contrast-100 brightness-90"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                        </button>

                        {images.length > 1 && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setMobileGalleryIdx((prev) =>
                                  prev === 0 ? images.length - 1 : prev - 1,
                                )
                              }
                              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/65 hover:bg-black/90 text-white border border-white/15 backdrop-blur-md shadow-lg flex items-center justify-center transition-colors cursor-pointer"
                              aria-label="Previous image"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setMobileGalleryIdx((prev) =>
                                  prev === images.length - 1 ? 0 : prev + 1,
                                )
                              }
                              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-black/65 hover:bg-black/90 text-white border border-white/15 backdrop-blur-md shadow-lg flex items-center justify-center transition-colors cursor-pointer"
                              aria-label="Next image"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                          </>
                        )}
                      </div>

                      <div className="flex flex-col items-center gap-2 mt-3">
                        {images.length > 1 && (
                          <div className="flex items-center justify-center gap-2">
                            {images.map((img, idx) => (
                              <button
                                key={img}
                                type="button"
                                onClick={() => setMobileGalleryIdx(idx)}
                                aria-label={`Go to image ${idx + 1}`}
                                className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                                  idx === mobileGalleryIdx ? "bg-rose-600" : "bg-neutral-700"
                                }`}
                              />
                            ))}
                          </div>
                        )}
                        <span className="font-mono text-[11px] text-slate-500">
                          Tap photo to view in full color
                        </span>
                      </div>
                    </div>
                  )}

                  {activeExperience.summary ? (
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed text-justify pt-1">
                      {activeExperience.summary}
                    </p>
                  ) : (
                    <p className="font-mono text-xs text-slate-500 pt-1">
                      Role summary to be added.
                    </p>
                  )}
                </div>

                {/* Row-Divided Contributions (Zero Nested Cards) */}
                {activeExperience.achievements.length > 0 && (
                  <div className="flex flex-col">
                    <div className="pb-4 border-b border-white/10">
                      <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
                        <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-rose-600 shrink-0" />
                        <span>Key Contributions</span>
                      </h3>
                    </div>

                    {activeExperience.achievements.map((achievement, idx) => (
                      <div
                        key={idx}
                        className={`w-full py-5 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-6 items-start group ${
                          idx < activeExperience.achievements.length - 1
                            ? "border-b border-white/10"
                            : ""
                        }`}
                      >
                        <div className="md:col-span-2">
                          <span className="font-mono text-xs sm:text-sm text-slate-500 group-hover:text-rose-600 transition-colors">
                            [ {String(idx + 1).padStart(2, "0")} ]
                          </span>
                        </div>
                        <p className="md:col-span-10 text-sm sm:text-base text-slate-300 leading-relaxed text-justify">
                          {achievement}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
