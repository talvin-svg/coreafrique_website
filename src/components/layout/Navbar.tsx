"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { button } from "@/lib/utils/button";
import { cn } from "@/lib/utils/cn";
import { Logo } from "./Logo";

const links = [
  { href: "/about", label: "About" },
  { href: "/services/investment-advisory", label: "Investment Advisory" },
  { href: "/services/blockchain-education", label: "Blockchain Education" },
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
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        scrolled || open ? "border-line bg-ivory/95" : "border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Link href="/" aria-label="Core Afrique home" className="shrink-0">
          <Logo priority className="h-14 md:h-[60px]" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-4 py-2 text-[15px] transition-colors",
                  active ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-px origin-left bg-gold transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className={button("primary", "md", "hidden sm:inline-flex")}>
            Get in touch
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-line-strong text-ink transition-colors hover:bg-paper lg:hidden"
          >
            <span className="relative block h-3 w-4" aria-hidden="true">
              <span className={cn("absolute left-0 h-px w-4 bg-current transition-transform duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
              <span className={cn("absolute left-0 top-1.5 h-px w-4 bg-current transition-opacity", open && "opacity-0")} />
              <span className={cn("absolute left-0 h-px w-4 bg-current transition-transform duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" data-open={open} className="menu-panel absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-y border-line bg-ivory shadow-[0_24px_40px_-24px_rgb(11_34_38/0.25)] lg:hidden">
        <nav aria-label="Mobile" className="container-page flex flex-col py-4">
          {[{ href: "/", label: "Home" }, ...links].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="flex items-center justify-between border-b border-line py-4 font-display text-2xl font-light"
            >
              {link.label}
              {pathname === link.href && <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />}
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
