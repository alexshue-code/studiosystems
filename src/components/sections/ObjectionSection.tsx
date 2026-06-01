"use client";

import { content } from "@/data/content";
import { SectionWrapper } from "../SectionWrapper";
import { Pill } from "../Pill";
import { FAQAccordion } from "../FAQAccordion";

export function ObjectionSection() {
  const c = content.objections;

  return (
    <SectionWrapper className="bg-[#faf9f6] px-6 sm:px-10 lg:px-14 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1340px]">
        <div className="grid gap-16 lg:grid-cols-[340px_1fr] lg:gap-24">

          {/* Left */}
          <div className="lg:pt-2">
            <Pill text={c.eyebrow} className="mb-6" />
            <h2 className="font-serif text-2xl font-light leading-snug text-[#1e1e1e] sm:text-3xl">
              {c.headline}
            </h2>
            <p className="mt-5 text-[14px] leading-relaxed text-[#9a8e82]">
              If anything is holding you back, the answer is likely below.
            </p>
          </div>

          {/* Right */}
          <FAQAccordion items={c.items} />

        </div>
      </div>
    </SectionWrapper>
  );
}
