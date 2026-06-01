"use client";

import { content } from "@/data/content";
import { assets } from "@/data/assets";
import { SectionWrapper } from "../SectionWrapper";
import { ImagePlaceholder } from "../ImagePlaceholder";

export function ShiftSection() {
  const c = content.shift;

  const galleryImages = [
    { src: assets.shiftImageOne, label: "Shift Gallery Image One — 800x1000px" },
    { src: assets.shiftImageTwo, label: "Shift Gallery Image Two — 800x1000px" },
    { src: assets.shiftImageThree, label: "Shift Gallery Image Three — 800x1000px" },
    { src: assets.shiftImageFour, label: "Shift Gallery Image Four — 800x1000px" },
  ];

  return (
    <SectionWrapper className="bg-[#f5f1eb] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1340px] px-6 sm:px-10 lg:px-14 mb-16">
        <div className="max-w-2xl">
          <h2 className="font-serif mb-7 text-3xl font-light leading-[1.1] tracking-tight text-[#1e1e1e] sm:text-[2.4rem] lg:text-[2.8rem]">
            {c.headline}
          </h2>

          <p className="mb-6 text-[15px] text-[#6b6460]">{c.body}</p>

          <ul className="mb-8 space-y-3.5">
            {c.changes.map((item) => (
              <li key={item} className="flex items-start gap-3.5">
                <span className="mt-[9px] h-px w-5 shrink-0 bg-[#c9a96e]/60" />
                <span className="text-[15px] text-[#4a4440] leading-snug">{item}</span>
              </li>
            ))}
          </ul>

          <div className="border-l-[2px] border-[#c9a96e]/30 pl-5">
            <p className="font-serif text-[17px] font-light italic leading-relaxed text-[#4a4440]">
              {c.closing}
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal editorial gallery */}
      <div className="pl-6 sm:pl-10 lg:pl-14">
        <div
          className="gallery-scroll flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4"
          style={{ scrollPaddingLeft: "1.5rem" }}
        >
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className="shrink-0 snap-start w-[72vw] max-w-[360px] sm:w-[40vw] sm:max-w-[420px] lg:max-w-[340px]"
            >
              <div className="overflow-hidden rounded-2xl">
                <ImagePlaceholder
                  src={img.src || undefined}
                  alt={img.label}
                  label={img.label}
                  aspectRatio="aspect-[4/5]"
                />
              </div>
            </div>
          ))}
          {/* Spacer */}
          <div className="shrink-0 w-6 sm:w-10 lg:w-14" />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="mt-6 flex items-center gap-3 px-6 sm:px-10 lg:px-14">
        <div className="h-px w-10 bg-[#c9a96e]/30" />
        <span className="text-[10px] tracking-[0.18em] uppercase text-[#9a8e82]">Scroll to browse</span>
      </div>
    </SectionWrapper>
  );
}
