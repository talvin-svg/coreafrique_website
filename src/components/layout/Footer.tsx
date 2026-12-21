import Link from "next/link";
import { companyInfo } from "@/lib/data/company";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/services/investment-advisory", label: "Investment Advisory" },
      { href: "/services/blockchain-education", label: "Blockchain Education" },
    ],
  },
];

const socials = [
  { key: "linkedin", label: "LinkedIn" },
  { key: "twitter", label: "X" },
] as const;

export function Footer() {
  return (
    <footer className="rule-double-top bg-ivory">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:gap-8 lg:py-20">
        <div className="md:col-span-5">
          <Logo className="h-20" />
          <p className="mt-6 max-w-sm font-display text-xl leading-snug text-ink italic">{companyInfo.tagline}.</p>
        </div>

        {columns.map((col) => (
          <div key={col.title} className="md:col-span-2">
            <h2 className="eyebrow mb-5 border-b border-ink pb-2 text-ink">{col.title}</h2>
            <ul className="space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink/80 transition-colors hover:text-gold-deep">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="md:col-span-3">
          <h2 className="eyebrow mb-5 border-b border-ink pb-2 text-ink">Contact</h2>
          <ul className="space-y-3 text-ink/80">
            <li>
              <a href={`mailto:${companyInfo.email}`} className="transition-colors hover:text-gold-deep">
                {companyInfo.email}
              </a>
            </li>
            <li>
              <a href={`tel:${companyInfo.phone.replace(/[^\d+]/g, "")}`} className="transition-colors hover:text-gold-deep">
                {companyInfo.phone}
              </a>
            </li>
            <li className="text-muted">Cantonments, Accra, Ghana</li>
          </ul>
          <div className="mt-6 flex gap-4">
            {socials.map(({ key, label }) =>
              companyInfo.socialLinks[key] ? (
                <a
                  key={key}
                  href={companyInfo.socialLinks[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  {label} ↗<span className="sr-only"> (opens in new tab)</span>
                </a>
              ) : null,
            )}
          </div>
        </div>
      </div>

      <div className="bg-ink text-ivory/60">
        <div className="container-page flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.</p>
          <p>Education, advocacy and advisory only. Not financial advice.</p>
        </div>
      </div>
    </footer>
  );
}
