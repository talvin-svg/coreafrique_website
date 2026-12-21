"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { button } from "@/lib/utils/button";
import { cn } from "@/lib/utils/cn";
import { Logo } from "./Logo";

const links = [
  { href: "/about", label: "About" },
  { href: "/services/blockchain-education", label: "Training" },
  { href: "/services/investment-advisory", label: "Advisory" },
  { href: "/#programmes", label: "Programmes" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 bg-ivory/95 backdrop-blur-[2px] transition-shadow duration-300",
        scrolled || open ? "shadow-[0_1px_0_var(--color-ink)]" : "",
      )}
    >
      <div className="container-page">
        <div
          className={cn(
            "eyebrow hidden justify-between overflow-hidden border-b border-ink text-muted transition-[max-height,padding,opacity] duration-300 md:flex",
            scrolled ? "max-h-0 border-transparent py-0 opacity-0" : "max-h-10 py-2.5 opacity-100",
          )}
        >
          <span>Accra · Est. 2010</span>
          <span>Investment advisory &amp; blockchain education</span>
        </div>
        <div className={cn("flex h-20 items-center justify-between gap-6", !scrolled && !open && "rule-double")}>
          <Link href="/" aria-label="Core Afrique home" className="shrink-0">
            <Logo priority className="h-12 md:h-14" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-[15px] underline-offset-[7px] transition-colors hover:underline hover:decoration-gold",
                    active ? "text-ink underline decoration-gold decoration-2" : "text-ink/75 hover:text-ink",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact" className={button("primary", "md", "hidden sm:inline-flex")}>
              Get in touch <span aria-hidden="true">→</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center border border-ink text-ink transition-colors hover:bg-ink hover:text-ivory lg:hidden"
            >
              <span className="relative block h-3 w-4" aria-hidden="true">
                <span className={cn("absolute left-0 h-px w-4 bg-current transition-transform duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 top-1.5 h-px w-4 bg-current transition-opacity", open && "opacity-0")} />
                <span className={cn("absolute left-0 h-px w-4 bg-current transition-transform duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-menu" data-open={open} className="menu-panel absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b-[3px] border-double border-ink bg-ivory lg:hidden">
        <nav aria-label="Mobile" className="container-page flex flex-col py-4">
          {[{ href: "/", label: "Home" }, ...links].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="flex items-center justify-between border-b border-line py-4 font-display text-[1.75rem] font-medium tracking-tight"
            >
              {link.label}
              {pathname === link.href && <span aria-hidden="true" className="font-display text-lg text-gold italic">now reading</span>}
            </Link>
          ))}
          <Link href="/contact" className={button("primary", "lg", "mt-6 w-full")}>
            Get in touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
