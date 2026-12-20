import type { Metadata } from "next";
import Image from "next/image";
import { CTA } from "@/components/home/CTA";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { companyInfo } from "@/lib/data/company";
import { teamData } from "@/lib/data/team";
import { timelineData } from "@/lib/data/timeline";

export const metadata: Metadata = {
  title: "About",
  description: companyInfo.description,
};

const founder = teamData[0];
const team = teamData.slice(1);

const values = [
  { title: "Integrity", description: "We operate with transparency and hold ourselves to the highest ethical standards." },
  { title: "Excellence", description: "We pursue mastery in our craft, continuously improving our expertise." },
  { title: "Impact", description: "We measure success by the positive change we create for our clients." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>Building Africa&apos;s <em className="font-normal text-teal italic">digital future</em></>}
        intro="Core Afrique Investment Ltd is a Ghanaian boutique investment and advisory firm focused on unlocking value across emerging technologies, digital assets, and frontier markets."
      />

      {/* Mission & vision */}
      <section className="section-y">
        <div className="container-page">
        <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line md:grid-cols-2">
          {[
            { label: "Mission", text: "Building future-ready enterprises through strategic advisory, investment structuring, and capacity building." },
            { label: "Vision", text: "To be the trusted bridge between innovation and regulation in Africa's digital economy." },
          ].map((item, i) => (
            <Reveal key={item.label} delay={i * 80} className="bg-paper p-8 md:p-12 lg:p-14">
              <p className="eyebrow mb-6 flex items-center gap-3 text-gold-deep">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-burgundy" />
                {item.label}
              </p>
              <p className="font-display text-3xl leading-[1.2] font-light tracking-tight text-balance md:text-[2.25rem]">{item.text}</p>
            </Reveal>
          ))}
        </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-y border-y border-line bg-paper">
        <div className="container-page">
          <SectionHead index="01" eyebrow="Journey" title="Our milestones" />
          <div className="relative">
          <Reveal variant="rule" className="absolute top-[7px] right-0 left-0 hidden h-px bg-line-strong md:block" />
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
            {timelineData.map((event, i) => (
              <Reveal as="li" key={event.id} delay={150 + i * 120} className="group relative pl-8 md:pl-0">
                <span aria-hidden="true" className="absolute top-0 left-0 grid size-[15px] place-items-center rounded-full border border-gold bg-paper md:relative md:mb-8">
                  <span className="size-[5px] rounded-full bg-gold" />
                </span>
                <span aria-hidden="true" className="absolute top-4 bottom-[-2.5rem] left-[7px] w-px bg-line-strong group-last:hidden md:hidden" />
                <p className="font-display text-6xl leading-none font-extralight tracking-[-0.04em] text-teal tabular-nums md:text-7xl">{event.year}</p>
                <h3 className="mt-5 text-lg font-semibold">{event.title}</h3>
                <p className="mt-2 max-w-sm leading-relaxed text-muted">{event.description}</p>
              </Reveal>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* Founder */}
      {founder && (
        <section className="section-y">
          <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[28px] border border-line bg-ivory-2">
                <Image
                  src={founder.image ?? ""}
                  alt={founder.name}
                  width={960}
                  height={1200}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm">
                <span className="text-muted">{founder.role}</span>
                {founder.linkedinUrl && (
                  <a href={founder.linkedinUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-ink underline decoration-gold underline-offset-4 hover:decoration-2">
                    LinkedIn ↗<span className="sr-only"> (opens in new tab)</span>
                  </a>
                )}
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <SectionHead index="02" eyebrow="Leadership" title={founder.name} className="mb-8 lg:mb-10" />
              <Reveal delay={60}>
                <p className="text-lg leading-[1.75] text-ink/85">{founder.bio}</p>
              </Reveal>

              <div className="mt-12 grid gap-10 md:grid-cols-2">
                <Reveal delay={100}>
                  <h3 className="eyebrow mb-4 text-subtle">Credentials</h3>
                  <ul className="divide-y divide-line border-y border-line">
                    {founder.qualifications.map((q) => (
                      <li key={q} className="py-3 text-[15px] leading-snug">{q}</li>
                    ))}
                  </ul>
                </Reveal>
                {founder.professionalHighlights && founder.professionalHighlights.length > 0 && (
                  <Reveal delay={160}>
                    <h3 className="eyebrow mb-4 text-subtle">Highlights</h3>
                    <ul className="divide-y divide-line border-y border-line">
                      {founder.professionalHighlights.map((h) => (
                        <li key={h} className="py-3 text-[15px] leading-snug">{h}</li>
                      ))}
                    </ul>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Team */}
      <section className="section-y border-t border-line">
        <div className="container-page">
          <SectionHead index="03" eyebrow="Team" title="Our people" intro="One team across Core Afrique and our sister firm, Afrique Advisors Canada." align="split" />
          <div className="grid gap-4 md:grid-cols-2">
            {team.map((member, i) => (
              <Reveal key={member.id} delay={i * 70} className="flex gap-5 rounded-3xl border border-line bg-paper p-6 transition-colors hover:border-line-strong md:p-7">
                {member.image && (
                  <Image src={member.image} alt={member.name} width={200} height={200} className="size-16 shrink-0 rounded-2xl object-cover md:size-20" />
                )}
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-normal tracking-tight md:text-2xl">{member.name}</h3>
                  <p className="mt-0.5 text-sm font-medium text-gold-deep">{member.role}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden bg-teal-deep text-ivory">
        <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 opacity-60" />
        <div className="container-page section-y relative">
          <SectionHead index="04" eyebrow="Values" title="What we stand for" tone="dark" />
          <div className="grid md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} className="border-t border-ivory/15 py-8 md:pr-10">
                <p className="font-display text-sm text-gold-light tabular-nums">0{i + 1}</p>
                <h3 className="mt-4 font-display text-3xl font-light tracking-tight">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-ivory/70">{v.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-20 lg:pt-28">
        <CTA title="Want to work with us?" body="Get in touch to discuss how we can help you reach your goals." primary={{ href: "/contact", label: "Contact us" }} secondary={{ href: "/services/investment-advisory", label: "Explore services" }} />
      </div>
    </>
  );
}
