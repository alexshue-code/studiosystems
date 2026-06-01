import { type ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "gold";
  className?: string;
  onClick?: () => void;
}

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-3 rounded-full font-medium tracking-[0.07em] uppercase transition-all duration-500 cursor-pointer text-[12px] px-8 py-[14px]";

  const styles = {
    primary:
      "bg-[#1e1e1e] text-white hover:bg-[#333] hover:shadow-2xl hover:shadow-black/25 hover:-translate-y-px",
    secondary:
      "border border-white/20 text-white hover:bg-white/10 hover:border-white/35 backdrop-blur-sm",
    ghost:
      "border border-[#1e1e1e]/15 text-[#1e1e1e] hover:border-[#1e1e1e]/30 hover:bg-[#1e1e1e]/[0.04]",
    gold:
      "bg-[#c9a96e] text-[#111] font-semibold hover:bg-[#d8bc84] hover:shadow-xl hover:shadow-[#c9a96e]/25 hover:-translate-y-px",
  };

  const classes = `${base} ${styles[variant]} ${className}`;

  if (href) return <a href={href} className={classes}>{children}</a>;
  return <button onClick={onClick} className={classes}>{children}</button>;
}
