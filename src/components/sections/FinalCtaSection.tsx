"use client";

import { content } from "@/data/content";
import { assets } from "@/data/assets";
import { SectionWrapper } from "../SectionWrapper";
import { Button } from "../Button";

export function FinalCtaSection() {
  const c = content.finalCta;

  return (
    <SectionWrapper className="relative flex min-h-[80vh] items-center overflow-hidden bg-[#0f0e0c] px-6 sm:px-10 lg:px-14 py-28 sm:py-36 lg:py-44">
      {/* Background */}
      {assets.finalCtaBackground && (
        <img
          src={assets.finalCtaBackground}
          alt="Cinematic wedding close"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f0e0c]/40 via-transparent to-[#0f0e0c]/90" />

      {/* Warm ambient */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[500px] rounded-full bg-[#c9a96e]/[0.04] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1340px] w-full">
        <div className="mx-auto max-w-2xl text-center">

          <h2 className="font-serif mb-8 text-[2.4rem] font-light leading-[1.08] tracking-tight text-white sm:text-[3rem] lg:text-[3.8rem]">
            {c.headline}
            <span className="block font-serif italic text-white/40 mt-3">
              {c.headlineItalic}
            </span>
          </h2>

          <p className="mb-12 text-[15px] leading-relaxed text-white/40 max-w-md mx-auto">
            {c.subhead}
          </p>

          <Button href={c.ctaUrl} variant="gold" className="text-[12px] py-4 px-12">
            {c.cta}
          </Button>

        </div>
      </div>
    </SectionWrapper>
  );
}
