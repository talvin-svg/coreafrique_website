import { cn } from "./cn";

type Variant = "primary" | "gold" | "ghost" | "light";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-200";

const variants: Record<Variant, string> = {
  primary: "bg-teal text-ivory hover:bg-teal-deep shadow-[0_1px_0_rgb(255_255_255/0.08)_inset,0_10px_24px_-12px_rgb(13_63_69/0.6)]",
  gold: "bg-gold text-white hover:bg-gold-deep",
  ghost: "border border-line-strong text-ink hover:border-ink hover:bg-paper",
  light: "border border-white/30 text-ivory hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-7 text-[15px]",
};

export function button(variant: Variant = "primary", size: Size = "lg", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}
