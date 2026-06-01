interface PillProps {
  text: string;
  light?: boolean;
  className?: string;
}

export function Pill({ text, light = false, className = "" }: PillProps) {
  return (
    <p className={`text-[10px] font-semibold tracking-[0.22em] uppercase ${
      light ? "text-white/35" : "text-[#9a8e82]"
    } ${className}`}>
      {text}
    </p>
  );
}
