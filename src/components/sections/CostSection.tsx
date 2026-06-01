"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/data/content";

function RevealStatement({ text, index }: { text: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isLast = index === content.cost.statements.length - 1;

  return (
    <div
      ref={ref}
      className={`border-b py-8 sm:py-10 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${isLast ? "border-white/[0.04]" : "border-white/[0.06]"}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <p className={`font-serif font-light leading-[1.15] tracking-tight ${
        isLast
          ? "text-[1.25rem] italic text-white/35 sm:text-[1.6rem] lg:text-[2.2rem]"
          : "text-[1.35rem] text-white/70 sm:text-[1.8rem] lg:text-[2.6rem]"
      }`}>
        {text}
      </p>
    </div>
  );
}

export function CostSection() {
  const c = content.cost;

  return (
    <section className="bg-[#0f0e0c] px-6 sm:px-10 lg:px-14 py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1340px]">

        {/* Headline */}
        <div className="mb-14 max-w-xl">
          <p className="mb-6 text-[10px] font-semibold tracking-[0.22em] uppercase text-white/25">
            The Real Cost
          </p>
          <h2 className="font-serif text-2xl font-light leading-[1.15] text-white/60 sm:text-3xl">
            {c.headline}
          </h2>
        </div>

        {/* Large staggered statements */}
        <div className="mb-16">
          {c.statements.map((statement, i) => (
            <RevealStatement key={statement} text={statement} index={i} />
          ))}
        </div>

        {/* Supporting paragraph */}
        <div className="max-w-2xl border-l border-white/[0.08] pl-4 sm:pl-7">
          <p className="text-[15px] font-light leading-[1.85] text-white/40">
            {c.body}
          </p>
        </div>

      </div>
    </section>
  );
}
