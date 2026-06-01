"use client";

import { content } from "@/data/content";
import { SectionWrapper } from "../SectionWrapper";
import { Pill } from "../Pill";
import { Button } from "../Button";

export function OfferSection() {
  const c = content.offer;

  return (
    <SectionWrapper id="offer" className="relative bg-[#0f0e0c] px-6 sm:px-10 lg:px-14 py-24 sm:py-32 lg:py-40 overflow-hidden">
      {/* Warm glow accents */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#c9a96e]/[0.04] blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#c9a96e]/[0.03] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1340px]">
        <div className="mx-auto max-w-[680px]">

          <div className="mb-14 text-center">
            <Pill text={c.eyebrow} light className="mb-7" />
            <h2 className="font-serif mb-5 text-3xl font-light leading-[1.08] tracking-tight text-white sm:text-[2.4rem] lg:text-[3rem]">
              {c.headline}
            </h2>
            <p className="text-[15px] leading-relaxed text-white/40 max-w-md mx-auto">{c.subhead}</p>
          </div>

          {/* Offer card */}
          <div className="rounded-3xl border border-white/[0.07] bg-white/[0.03] p-8 sm:p-10 lg:p-12 backdrop-blur-sm" id="book">

            <div className="mb-8 flex items-baseline justify-between flex-wrap gap-3 border-b border-white/[0.06] pb-8">
              <p className="font-serif text-2xl font-light text-white">Full Studio Repositioning</p>
              <p className="text-[#c9a96e] text-lg font-light">{c.price}</p>
            </div>

            <ul className="mb-10 space-y-4">
              {c.includes.map((feature) => (
                <li key={feature} className="flex items-center gap-4">
                  <svg className="h-3.5 w-3.5 shrink-0 text-[#c9a96e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  <span className="text-[14px] font-light text-white/60">{feature}</span>
                </li>
              ))}
            </ul>

            <Button href={c.ctaUrl} variant="gold" className="w-full justify-center py-4 text-[12px]">
              {c.cta}
            </Button>

            <p className="mt-5 text-center text-[11px] tracking-wide text-white/25">{c.smallText}</p>
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}
