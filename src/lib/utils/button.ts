import { cn } from "./cn";

type Variant = "primary" | "gold" | "ghost" | "light";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2.5 font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-200";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-ivory hover:bg-teal",
  gold: "bg-gold-light text-ink hover:bg-ivory",
  ghost: "border border-ink text-ink hover:bg-ink hover:text-ivory",
  light: "border border-ivory/40 text-ivory hover:bg-ivory/10",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-5 text-[15px]",
  lg: "h-12 px-7 text-[15px]",
};

export function button(variant: Variant = "primary", size: Size = "lg", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}
