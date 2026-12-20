import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";
import { button } from "@/lib/utils/button";

type Props = {
  title?: string;
  body?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
};

export function CTA({
  title = "Ready to build your digital future?",
  body = "Schedule a consultation with our team and discover how we can support your business in Africa's evolving digital economy.",
  primary = { href: "/contact", label: "Get in touch" },
  secondary = { href: "/about", label: "Learn about us" },
}: Props) {
  return (
    <section className="pb-20 lg:pb-28">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[32px] bg-teal px-7 py-14 text-ivory md:px-14 md:py-20 lg:px-20">
          <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 opacity-60" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-40 size-[460px] rounded-full border border-gold-light/25" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-8 -bottom-24 size-[300px] rounded-full border border-gold-light/20" />
          <div className="relative max-w-2xl">
            <h2 className="font-display text-4xl leading-[1.05] font-light tracking-[-0.02em] text-balance md:text-5xl lg:text-6xl">{title}</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">{body}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href={primary.href} className={button("gold")}>
                {primary.label} <Arrow />
              </Link>
              {secondary && (
                <Link href={secondary.href} className={button("light")}>
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
