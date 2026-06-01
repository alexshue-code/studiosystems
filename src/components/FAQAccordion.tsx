"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

export function FAQAccordion({ items, light = false }: { items: FAQItem[]; light?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className={`divide-y ${light ? "divide-white/8" : "divide-[#e8e2da]"}`}>
      {items.map((item, i) => (
        <div key={i}>
          <button
            className="flex w-full items-start justify-between gap-8 py-6 text-left"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className={`text-[15px] font-medium leading-snug ${light ? "text-white/80" : "text-[#1e1e1e]"}`}>
              {item.question}
            </span>
            <span
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                open === i
                  ? light
                    ? "border-white/30 bg-white/10 rotate-45"
                    : "border-[#1e1e1e] bg-[#1e1e1e] rotate-45"
                  : light
                  ? "border-white/15 bg-transparent"
                  : "border-[#d8d0c4]"
              }`}
            >
              <svg
                className={`h-3 w-3 transition-colors duration-300 ${
                  open === i ? "text-white" : light ? "text-white/40" : "text-[#9a8e82]"
                }`}
                fill="none"
                viewBox="0 0 12 12"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path strokeLinecap="round" d="M6 1v10M1 6h10" />
              </svg>
            </span>
          </button>

          <div className={`accordion-body ${open === i ? "open" : ""}`}>
            <div className="accordion-inner">
              <p className={`pb-6 text-[14px] leading-relaxed max-w-2xl ${light ? "text-white/45" : "text-[#6b6460]"}`}>
                {item.answer}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
