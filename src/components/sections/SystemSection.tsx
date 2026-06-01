"use client";

import { content } from "@/data/content";
import { SectionWrapper } from "../SectionWrapper";
import { Pill } from "../Pill";

export function SystemSection() {
  const c = content.system;

  return (
    <SectionWrapper id="system" className="bg-[#faf9f6] px-6 sm:px-10 lg:px-14 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1340px]">

        {/* Header */}
        <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <Pill text={c.eyebrow} className="mb-7" />
            <h2 className="font-serif text-3xl font-light leading-[1.1] tracking-tight text-[#1e1e1e] sm:text-[2.4rem] lg:text-[2.8rem]">
              {c.headline}
            </h2>
          </div>
        </div>

        {/* System components — staggered list layout */}
        <div className="space-y-px">
          {c.components.map((item, i) => (
            <div
              key={item.number}
              className={`group flex flex-col gap-3 border-b border-[#e8e2da] py-8 sm:flex-row sm:items-start sm:gap-10 transition-all duration-300 hover:bg-[#f5f1eb] hover:px-6 hover:rounded-xl hover:border-transparent -mx-0 hover:-mx-6 ${
                i === 0 ? "border-t" : ""
              }`}
            >
              <span className="text-[11px] font-semibold text-[#c9a96e] tracking-[0.15em] shrink-0 sm:w-8 sm:pt-0.5">
                {item.number}
              </span>
              <div className="flex-1 sm:grid sm:grid-cols-2 sm:gap-12">
                <h3 className="font-serif text-xl font-light text-[#1e1e1e] mb-2 sm:mb-0">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#6b6460]">{item.body}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </SectionWrapper>
  );
}
