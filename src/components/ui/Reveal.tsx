import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type Props = {
  as?: ElementType;
  delay?: number;
  className?: string;
  children?: ReactNode;
  variant?: "reveal" | "rule";
};

/** Fades content up once it enters the viewport (driven by RevealObserver). */
export function Reveal({ as: Tag = "div", delay = 0, className, children, variant = "reveal" }: Props) {
  return (
    <Tag data-reveal="" className={cn(variant, className)} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}
