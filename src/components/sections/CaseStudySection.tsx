"use client";

import { content } from "@/data/content";
import { assets } from "@/data/assets";
import { SectionWrapper } from "../SectionWrapper";
import { Pill } from "../Pill";
import { Button } from "../Button";
import { BeforeAfterSlider } from "../BeforeAfterSlider";
import { MockupFrame } from "../MockupFrame";
import { ImagePlaceholder } from "../ImagePlaceholder";

export function CaseStudySection() {
  const c = content.caseStudy;

  return (
    <SectionWrapper id="case-study" className="bg-[#faf9f6] py-24 sm:py-32 lg:py-40 px-6 sm:px-10 lg:px-14">
      <div className="mx-auto max-w-[1340px]">

        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <Pill text={c.eyebrow} className="mb-7" />
          <h2 className="font-serif mb-7 text-3xl font-light leading-[1.1] tracking-tight text-[#1e1e1e] sm:text-[2.4rem] lg:text-[2.8rem]">
            {c.headline}
          </h2>

          <p className="mb-7 text-[15px] leading-relaxed text-[#6b6460]">{c.opening}</p>

          <p className="mb-5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#9a8e82]">
            {c.listHeading}
          </p>
          <ul className="space-y-3">
            {c.list.map((item) => (
              <li key={item} className="flex items-start gap-3.5">
                <span className="mt-[9px] h-px w-5 shrink-0 bg-[#c9a96e]/60" />
                <span className="text-[15px] text-[#4a4440]">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Before / After slider — THE HERO VISUAL */}
        <div className="mb-16">
          <BeforeAfterSlider
            beforeSrc={assets.amaraBeforeImage || undefined}
            afterSrc={assets.amaraAfterImage || undefined}
            className="shadow-2xl shadow-black/12"
          />
          <p className="mt-4 text-center text-[11px] tracking-[0.15em] uppercase text-[#9a8e82]">
            Drag to compare
          </p>
        </div>

        {/* Desktop + Mobile mockup */}
        <div className="mb-16 pb-10">
          <MockupFrame
            desktopSrc={assets.amaraDesktopImage || undefined}
            mobileSrc={assets.amaraMobileImage || undefined}
            desktopLabel="Amara Desktop Screenshot — 1400x875px"
            mobileLabel="Amara Mobile Screenshot — 400x711px"
            annotations={c.annotations}
          />
        </div>

        {/* Quote */}
        <div className="mb-14 mx-auto max-w-3xl">
          <div className="rounded-2xl bg-[#f5f1eb] border border-[#e8e2da]/60 p-10 sm:p-12 lg:p-14 text-center">
            <p className="font-serif mb-6 text-2xl font-light italic leading-relaxed text-[#2c2822] sm:text-3xl">
              &ldquo;{c.quote}&rdquo;
            </p>
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9a8e82]">
              {c.quoteAuthor}
            </p>
          </div>
        </div>

        {/* View site CTA */}
        <div className="flex items-center justify-between flex-wrap gap-4 border-t border-[#e8e2da] pt-8">
          <p className="text-[13px] text-[#9a8e82]">View the live Amara experience</p>
          <Button href={c.buttonUrl} variant="ghost">
            {c.buttonText}
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </Button>
        </div>

      </div>
    </SectionWrapper>
  );
}
