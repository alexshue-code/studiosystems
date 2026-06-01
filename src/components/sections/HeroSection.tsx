"use client";

import { content } from "@/data/content";
import { assets } from "@/data/assets";
import { Button } from "../Button";
import { ImagePlaceholder } from "../ImagePlaceholder";

// ─── Visual Proof Stack (right side) ─────────────────────────────────────────

function DesktopMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#e4ddd4]/70 bg-white shadow-2xl shadow-[#1e1e1e]/10">
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-[#ece6de] bg-[#f7f4f0] px-4 py-2.5">
        <div className="flex gap-1.5">
          <div className="h-2 w-2 rounded-full bg-[#e4ddd4]" />
          <div className="h-2 w-2 rounded-full bg-[#e4ddd4]" />
          <div className="h-2 w-2 rounded-full bg-[#e4ddd4]" />
        </div>
        <div className="ml-3 h-3 flex-1 max-w-[200px] rounded bg-[#ece6de]" />
      </div>
      <ImagePlaceholder
        src={assets.amaraDesktopImage || undefined}
        alt="Premium wedding studio website"
        label="Desktop Website Mockup — amaraDesktopImage"
        aspectRatio="aspect-[16/10]"
        className="rounded-none"
      />
    </div>
  );
}

function MobileOverlay() {
  return (
    <div className="absolute -bottom-6 right-4 sm:right-0 z-20 w-[22%] min-w-[76px] max-w-[120px]">
      <div className="rounded-[18px] border-[2.5px] border-[#1e1e1e]/8 bg-white p-1 shadow-2xl shadow-[#1e1e1e]/15">
        <div className="mx-auto mb-1 h-[3px] w-5 rounded-full bg-[#e4ddd4]" />
        <ImagePlaceholder
          src={assets.amaraMobileImage || undefined}
          alt="Mobile website experience"
          label="Mobile Mockup"
          aspectRatio="aspect-[9/16]"
          className="rounded-[10px]"
        />
      </div>
    </div>
  );
}

function BeforeAfterCard() {
  return (
    <div className="absolute -bottom-5 -left-2 sm:-left-6 z-20 w-[48%] max-w-[195px] rounded-2xl border border-[#e4ddd4]/80 bg-white/95 p-3 shadow-xl shadow-[#1e1e1e]/10 backdrop-blur-sm">
      <p className="mb-2.5 text-[8px] font-bold tracking-[0.2em] uppercase text-[#9a8e82]">
        The Transformation
      </p>
      <div className="grid grid-cols-2 gap-1.5">
        <div>
          <div className="mb-1 overflow-hidden rounded-lg">
            <ImagePlaceholder
              src={assets.amaraBeforeImage || undefined}
              alt="Before"
              label="Before"
              aspectRatio="aspect-[4/3]"
              className="rounded-lg"
            />
          </div>
          <p className="text-center text-[8px] font-medium text-[#b0a898]">Before</p>
        </div>
        <div>
          <div className="mb-1 overflow-hidden rounded-lg">
            <ImagePlaceholder
              src={assets.amaraAfterImage || undefined}
              alt="After"
              label="After"
              aspectRatio="aspect-[4/3]"
              className="rounded-lg"
              dark
            />
          </div>
          <p className="text-center text-[8px] font-medium text-[#b0a898]">After</p>
        </div>
      </div>
    </div>
  );
}

function InquiryCard() {
  return (
    <div className="absolute -top-5 -right-2 sm:-right-6 z-20 w-[56%] max-w-[216px] rounded-2xl border border-[#e4ddd4]/80 bg-white/95 px-4 py-3.5 shadow-xl shadow-[#1e1e1e]/10 backdrop-blur-sm">
      <div className="flex items-start gap-2.5">
        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f5f1eb]">
          <svg className="h-3.5 w-3.5 text-[#c9a96e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
          </svg>
        </div>
        <div className="min-w-0">
          <div className="mb-0.5 flex items-center gap-1.5">
            <p className="text-[10px] font-semibold text-[#1e1e1e]">New Inquiry</p>
            <span className="h-1.5 w-1.5 rounded-full bg-[#7db88a] shrink-0" />
          </div>
          <p className="text-[11px] leading-snug text-[#6b6460]">
            &ldquo;Loved your work — would love to discuss our September wedding.&rdquo;
          </p>
          <p className="mt-1.5 text-[9px] text-[#b0a898]">Just now</p>
        </div>
      </div>
    </div>
  );
}

function HeroVisualStack() {
  return (
    /* Extra padding creates room for the floating overflow cards */
    <div className="relative pt-10 pb-10 px-8 sm:px-6 sm:pt-8 sm:pb-8 animate-fade-in delay-300">

      {/* Subtle warm background glow behind the stack */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#f0ebe0]/60 to-transparent blur-2xl" />

      {/* Slight editorial rotation on the entire stack */}
      <div className="relative" style={{ transform: "rotate(-0.6deg)" }}>
        <DesktopMockup />
        <MobileOverlay />
      </div>

      {/* Floating cards sit outside the rotated wrapper so they feel independent */}
      <BeforeAfterCard />
      <InquiryCard />
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

export function HeroSection() {
  const c = content.hero;

  return (
    <section className="relative bg-[#faf9f6] overflow-hidden">

      {/* Subtle warm grain texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Ambient warm gradient — top right */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#f0e6d2]/40 blur-[120px]" />

      {/* Main grid */}
      <div className="relative mx-auto max-w-[1340px] px-6 sm:px-10 lg:px-14">
        <div className="grid min-h-screen items-center gap-12 lg:min-h-0 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:py-0 lg:min-h-screen">

          {/* ── Left side: copy ── */}
          <div className="order-1 pt-32 pb-8 sm:pt-36 lg:py-32">

            <p className="animate-fade-up delay-100 mb-6 text-[10px] font-bold tracking-[0.24em] uppercase text-[#c9a96e]">
              {c.eyebrow}
            </p>

            <h1 className="animate-fade-up delay-200 font-serif mb-7 text-[2rem] font-light leading-[1.08] tracking-[-0.01em] text-[#1e1e1e] sm:text-[2.5rem] lg:text-[3rem] xl:text-[3.5rem]">
              {c.headline}
            </h1>

            <p className="animate-fade-up delay-300 mb-10 max-w-[480px] text-[15px] leading-[1.8] text-[#6b6460]">
              {c.subhead}
            </p>

            <div className="animate-fade-up delay-400 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button href={c.primaryCtaUrl} variant="gold">
                {c.primaryCta}
              </Button>
              <Button href={c.secondaryCtaUrl} variant="ghost">
                {c.secondaryCta}
              </Button>
            </div>

            <p className="animate-fade-up delay-500 mt-7 text-[11px] tracking-wide text-[#b0a898]">
              {c.trustLine}
            </p>

            {/* Minimal scroll cue on desktop */}
            <div className="mt-14 hidden items-center gap-3 lg:flex">
              <div className="animate-scroll-pulse h-10 w-[1px] bg-gradient-to-b from-[#c9a96e]/40 to-transparent" />
              <span className="text-[9px] font-medium tracking-[0.22em] uppercase text-[#c9a96e]/50">
                Scroll
              </span>
            </div>
          </div>

          {/* ── Right side: visual proof stack ── */}
          <div className="order-2 pb-16 sm:pb-20 lg:py-24 lg:pl-4">
            <HeroVisualStack />
          </div>

        </div>
      </div>
    </section>
  );
}
