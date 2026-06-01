"use client";

import { content } from "@/data/content";
import { assets } from "@/data/assets";
import { SectionWrapper } from "../SectionWrapper";
import { ImagePlaceholder } from "../ImagePlaceholder";

export function WhyUsSection() {
  const c = content.whyUs;

  return (
    <SectionWrapper className="bg-[#171512] px-6 sm:px-10 lg:px-14 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1340px]">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">

          {/* Left — portrait */}
          <div className="relative order-2 lg:order-1">
            <ImagePlaceholder
              src={assets.founderImage || undefined}
              alt="Founder portrait"
              label="Founder Portrait — 800x1000px"
              aspectRatio="aspect-[4/5]"
              className="rounded-2xl"
              dark
            />
            {/* Gold accent corner */}
            <div className="absolute -bottom-5 -right-5 h-24 w-24 rounded-2xl border border-[#c9a96e]/15 hidden lg:block" />
          </div>

          {/* Right — copy */}
          <div className="order-1 lg:order-2">
            <h2 className="font-serif mb-8 text-3xl font-light leading-[1.1] tracking-tight text-white sm:text-[2.4rem] lg:text-[2.8rem]">
              {c.headline}
            </h2>

            <p className="mb-6 text-[15px] leading-relaxed text-white/45">{c.body}</p>

            <div className="mb-8 border-l border-white/[0.08] pl-6">
              <p className="text-[15px] leading-relaxed text-white/45">{c.contrast}</p>
            </div>

            <ul className="mb-10 space-y-3">
              {c.pillars.map((p) => (
                <li key={p} className="flex items-start gap-3.5">
                  <span className="mt-[9px] h-px w-5 shrink-0 bg-[#c9a96e]/50" />
                  <span className="text-[14px] text-white/55">{p}</span>
                </li>
              ))}
            </ul>

            <div className="border-t border-white/[0.06] pt-8">
              <p className="font-serif text-[17px] font-light italic text-white/35 leading-relaxed">
                {c.closing}
              </p>
            </div>
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
}
