"use client";

import { content } from "@/data/content";
import { assets } from "@/data/assets";
import { SectionWrapper } from "../SectionWrapper";
import { Pill } from "../Pill";
import { ImagePlaceholder } from "../ImagePlaceholder";

export function ProblemSection() {
  const c = content.problem;

  return (
    <SectionWrapper className="bg-[#faf9f6] px-6 sm:px-10 lg:px-14 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1340px]">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">

          {/* Left — copy */}
          <div>
            <Pill text={c.eyebrow} className="mb-8" />

            <h2 className="font-serif mb-5 text-3xl font-light leading-[1.1] tracking-tight text-[#1e1e1e] sm:text-[2.4rem] lg:text-[2.8rem]">
              {c.headline}
            </h2>

            <p className="font-serif mb-10 text-2xl font-light italic text-[#c9a96e] sm:text-3xl">
              {c.statement}
            </p>

            <p className="mb-5 text-[14px] text-[#6b6460]">{c.body}</p>

            <ul className="mb-8 space-y-3">
              {c.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3.5">
                  <span className="mt-[9px] h-px w-5 shrink-0 bg-[#c9a96e]/60" />
                  <span className="text-[15px] text-[#4a4440] leading-snug">{b}</span>
                </li>
              ))}
            </ul>

            <p className="mb-5 text-[14px] leading-relaxed text-[#6b6460]">{c.closing}</p>

            <div className="border-l-[2px] border-[#c9a96e]/30 pl-5">
              <p className="font-serif text-[17px] font-light italic leading-relaxed text-[#4a4440]">
                {c.question}
              </p>
            </div>
          </div>

          {/* Right — before/after browser cards */}
          <div className="space-y-4">
            {/* Before */}
            <div className="relative">
              <div className="absolute -top-3 left-5 z-10">
                <span className="rounded-full bg-[#e4ddd4] px-4 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#6b6460]">
                  Most Studio Sites
                </span>
              </div>
              <div className="rounded-xl overflow-hidden border border-[#e8e2da] bg-white shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-[#ece6de] bg-[#f7f4f0] px-3 py-2.5">
                  <div className="h-2 w-2 rounded-full bg-[#e4ddd4]" />
                  <div className="h-2 w-2 rounded-full bg-[#e4ddd4]" />
                  <div className="h-2 w-2 rounded-full bg-[#e4ddd4]" />
                  <div className="ml-3 h-3 w-28 rounded bg-[#ece6de]" />
                </div>
                <ImagePlaceholder
                  src={assets.problemBeforeImage || undefined}
                  alt="Generic wedding website"
                  label="Generic Website Example — 1400x875px"
                  aspectRatio="aspect-[16/9]"
                  className="rounded-none"
                />
              </div>
            </div>

            {/* After */}
            <div className="relative ml-5 sm:ml-12">
              <div className="absolute -top-3 left-5 z-10">
                <span className="rounded-full bg-[#1e1e1e] px-4 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase text-white">
                  Premium Studio Experience
                </span>
              </div>
              <div className="rounded-xl overflow-hidden border border-[#2a2a2a] bg-[#1e1e1e] shadow-2xl shadow-black/20">
                <div className="flex items-center gap-1.5 border-b border-white/5 bg-[#2a2a2a] px-3 py-2.5">
                  <div className="h-2 w-2 rounded-full bg-white/10" />
                  <div className="h-2 w-2 rounded-full bg-white/10" />
                  <div className="h-2 w-2 rounded-full bg-white/10" />
                  <div className="ml-3 h-3 w-28 rounded bg-white/8" />
                </div>
                <ImagePlaceholder
                  src={assets.problemAfterImage || undefined}
                  alt="Premium editorial wedding website"
                  label="Premium Studio Website — 1400x875px"
                  aspectRatio="aspect-[16/9]"
                  className="rounded-none"
                  dark
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}
