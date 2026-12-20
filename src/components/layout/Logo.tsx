import Image from "next/image";
import { cn } from "@/lib/utils/cn";

export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/images/logos/core-afrique-logo.png"
      alt="Core Afrique Investment Ltd"
      width={716}
      height={420}
      priority={priority}
      className={cn("h-12 w-auto", className)}
    />
  );
}
