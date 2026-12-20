import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { companyInfo } from "@/lib/data/company";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Core Afrique about investment advisory, blockchain education or partnerships.",
};

const details = [
  { label: "Office", value: companyInfo.address },
  { label: "Phone", value: companyInfo.phone, href: `tel:${companyInfo.phone.replace(/[^\d+]/g, "")}` },
  { label: "Email", value: companyInfo.email, href: `mailto:${companyInfo.email}` },
  { label: "Hours", value: "Monday – Friday, 9:00 – 17:00 GMT" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={<>Let&apos;s start a <em className="font-normal text-teal italic">conversation</em></>}
        intro="Whether you're looking for investment advisory, blockchain education or strategic guidance, we're here to help."
      />

      <section className="section-y">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="mb-8 font-display text-3xl font-light tracking-tight md:text-4xl">Send us a message</h2>
            <ContactForm />
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <div className="rounded-[28px] bg-teal-deep p-8 text-ivory md:p-10 lg:sticky lg:top-28">
              <h2 className="font-display text-3xl font-light tracking-tight">Get in touch</h2>
              <p className="mt-3 leading-relaxed text-ivory/70">Reach us directly, or use the form and we&apos;ll reply within two business days.</p>
              <dl className="mt-8 divide-y divide-ivory/15 border-y border-ivory/15">
                {details.map((d) => (
                  <div key={d.label} className="grid gap-1 py-5 sm:grid-cols-[6rem_1fr]">
                    <dt className="eyebrow pt-0.5 text-gold-light">{d.label}</dt>
                    <dd className="leading-relaxed">
                      {d.href ? (
                        <a href={d.href} className="underline decoration-ivory/30 underline-offset-4 transition-colors hover:decoration-gold-light">
                          {d.value}
                        </a>
                      ) : (
                        <span className="text-ivory/85">{d.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              {companyInfo.socialLinks.linkedin && (
                <a href={companyInfo.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm text-ivory/70 underline-offset-4 hover:text-ivory hover:underline">
                  LinkedIn ↗<span className="sr-only"> (opens in new tab)</span>
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
