import { content } from "@/data/content";

export function Footer() {
  const c = content.footer;
  return (
    <footer className="bg-[#080807] px-6 sm:px-10 lg:px-14 py-10 border-t border-white/[0.04]">
      <div className="mx-auto max-w-[1340px] flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/30">{c.brand}</p>
          <p className="mt-1 text-[11px] text-white/15">{c.tagline}</p>
        </div>
        <p className="text-[11px] text-white/15">{c.copyright}</p>
      </div>
    </footer>
  );
}
