"use client";

import { content } from "@/data/content";
import { SectionWrapper } from "../SectionWrapper";
import { Pill } from "../Pill";

export function WhyItWorksSection() {
  const c = content.whyItWorks;

  return (
    <SectionWrapper className="bg-[#171512] px-6 sm:px-10 lg:px-14 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1340px]">

        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <Pill text={c.eyebrow} light className="mb-7" />
          <h2 className="font-serif mb-6 text-3xl font-light leading-[1.1] tracking-tight text-white sm:text-[2.4rem] lg:text-[2.8rem]">
            {c.headline}
          </h2>
          <p className="text-[15px] leading-relaxed text-white/45">{c.body}</p>
        </div>

        {/* Psychology flow — 5 connected steps */}
        <div className="mb-16 relative">
          {/* Mobile: vertical stack */}
          <div className="flex flex-col gap-0 lg:hidden">
            {c.flow.map((step, i) => (
              <div key={step.step} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[10px] font-semibold text-white/40">
                    {step.step}
                  </div>
                  {i < c.flow.length - 1 && (
                    <div className="w-px flex-1 bg-gradient-to-b from-white/10 to-white/[0.03] my-2" />
                  )}
                </div>
                <div className="pb-8 pt-1.5">
                  <p className="mb-1.5 text-[13px] font-semibold tracking-[0.1em] uppercase text-[#c9a96e]">{step.label}</p>
                  <p className="text-[14px] leading-relaxed text-white/40">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: horizontal */}
          <div className="hidden lg:grid lg:grid-cols-5 gap-0 relative">
            {/* Connecting line */}
            <div className="absolute top-[18px] left-[calc(10%+18px)] right-[calc(10%+18px)] h-px bg-gradient-to-r from-white/5 via-white/12 to-white/5" />

            {c.flow.map((step) => (
              <div key={step.step} className="flex flex-col items-center text-center px-4">
                <div className="relative mb-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#171512] text-[10px] font-semibold text-white/40 z-10">
                  {step.step}
                </div>
                <p className="mb-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#c9a96e]">{step.label}</p>
                <p className="text-[13px] leading-relaxed text-white/35">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Insight callout */}
        <div className="border border-white/[0.06] rounded-2xl p-8 sm:p-10 lg:p-12 bg-white/[0.02]">
          <p className="font-serif text-xl font-light italic leading-relaxed text-white/55 max-w-2xl">
            &ldquo;{c.insight}&rdquo;
          </p>
        </div>

      </div>
    </SectionWrapper>
  );
}
