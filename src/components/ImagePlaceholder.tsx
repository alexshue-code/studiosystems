interface ImagePlaceholderProps {
  src?: string;
  alt: string;
  label: string;
  className?: string;
  aspectRatio?: string;
  dark?: boolean;
}

export function ImagePlaceholder({
  src,
  alt,
  label,
  className = "",
  aspectRatio = "aspect-video",
  dark = false,
}: ImagePlaceholderProps) {
  if (src) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${aspectRatio} ${
        dark
          ? "border border-dashed border-white/8 bg-gradient-to-br from-[#252320] to-[#1c1a17]"
          : "border border-dashed border-[#d4ccc0]/50 bg-gradient-to-br from-[#f5f0e8] to-[#ede6d8]"
      } ${className}`}
    >
      <div className="flex flex-col items-center gap-3 px-6 text-center">
        <svg
          className={`h-6 w-6 ${dark ? "text-white/15" : "text-[#b0a090]/45"}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={0.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
          />
        </svg>
        <span className={`text-[10px] font-medium tracking-wider ${dark ? "text-white/25" : "text-[#9a8e82]/60"}`}>
          {label}
        </span>
      </div>
    </div>
  );
}
