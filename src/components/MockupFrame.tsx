import { ImagePlaceholder } from "./ImagePlaceholder";

interface MockupFrameProps {
  desktopSrc?: string;
  mobileSrc?: string;
  desktopLabel: string;
  mobileLabel: string;
  annotations?: string[];
  className?: string;
}

export function MockupFrame({
  desktopSrc,
  mobileSrc,
  desktopLabel,
  mobileLabel,
  annotations,
  className = "",
}: MockupFrameProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Desktop browser */}
      <div className="overflow-hidden rounded-2xl border border-[#e8e2da]/50 bg-white shadow-2xl shadow-black/[0.08]">
        <div className="flex items-center gap-2 border-b border-[#ece6de]/60 bg-[#faf9f6] px-4 py-3">
          <div className="flex gap-1.5">
            <div className="h-2 w-2 rounded-full bg-[#e4ddd4]" />
            <div className="h-2 w-2 rounded-full bg-[#e4ddd4]" />
            <div className="h-2 w-2 rounded-full bg-[#e4ddd4]" />
          </div>
          <div className="ml-3 h-4 w-56 rounded-md bg-[#ece6de]" />
        </div>
        <ImagePlaceholder
          src={desktopSrc}
          alt={desktopLabel}
          label={desktopLabel}
          aspectRatio="aspect-[16/10]"
          className="rounded-none"
        />
      </div>

      {/* Mobile overlay — stays inside right edge on small screens, peeks out on sm+ */}
      <div className="absolute -bottom-8 right-0 sm:-right-8 w-[22%] min-w-[80px] max-w-[150px]">
        <div className="rounded-[20px] border-[3px] border-black/10 bg-white p-1.5 shadow-2xl shadow-black/20">
          <div className="mx-auto mb-1 h-[3px] w-6 rounded-full bg-[#e4ddd4]" />
          <ImagePlaceholder
            src={mobileSrc}
            alt={mobileLabel}
            label={mobileLabel}
            aspectRatio="aspect-[9/16]"
            className="rounded-xl"
          />
        </div>
      </div>

      {/* Annotation dots */}
      {annotations?.map((note, i) => {
        const positions: React.CSSProperties[] = [
          { top: "22%", left: "10%" },
          { top: "52%", right: "36%" },
          { bottom: "22%", left: "28%" },
        ];
        return (
          <div key={note} className="group absolute z-10 hidden sm:flex items-center gap-2" style={positions[i]}>
            <div className="relative">
              <div className="h-3 w-3 rounded-full border-2 border-white bg-[#c9a96e] shadow-md" />
              <div className="absolute inset-0 animate-ping rounded-full bg-[#c9a96e]/25" />
            </div>
            <div className="whitespace-nowrap rounded-full bg-white/95 px-3 py-1 shadow-lg opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="text-[10px] font-medium tracking-wide text-[#4a4440]">{note}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
