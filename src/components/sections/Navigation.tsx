"use client";

import { useState, useEffect } from "react";
import { content } from "@/data/content";
import { Button } from "../Button";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-700 ${
        scrolled
          ? "bg-[#faf9f6]/92 backdrop-blur-xl border-b border-[#e4ddd4]/50 py-4 shadow-sm shadow-black/[0.03]"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[1340px] items-center justify-between px-6 sm:px-10 lg:px-14">

        {/* Logo */}
        <a
          href="#"
          className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#1e1e1e] hover:text-[#4a4440] transition-colors duration-300"
        >
          {content.nav.brand}
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-10 lg:flex">
          {content.nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#9a8e82] hover:text-[#1e1e1e] transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
          <Button href={content.nav.ctaUrl} variant="primary" className="py-3 px-6 text-[11px]">
            {content.nav.cta}
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-[5px]">
            <span className={`block h-[1.5px] w-5 bg-[#1e1e1e] transition-all duration-300 ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
            <span className={`block h-[1.5px] w-5 bg-[#1e1e1e] transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block h-[1.5px] w-5 bg-[#1e1e1e] transition-all duration-300 ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`lg:hidden overflow-hidden transition-all duration-500 ${open ? "max-h-72" : "max-h-0"}`}>
        <div className="bg-[#faf9f6] border-t border-[#e4ddd4]/50 px-6 py-6 space-y-5">
          {content.nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-[12px] tracking-[0.1em] uppercase text-[#9a8e82] hover:text-[#1e1e1e] transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button href={content.nav.ctaUrl} className="w-full justify-center py-3 text-[11px]">
            {content.nav.cta}
          </Button>
        </div>
      </div>
    </nav>
  );
}
