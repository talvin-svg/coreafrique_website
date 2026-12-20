import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/home/CTA";
import { Arrow } from "@/components/ui/Arrow";
import { FactCard, Split } from "@/components/ui/FactRow";
import { NumberedList } from "@/components/ui/NumberedList";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { serviceCategories } from "@/lib/data/services";
import { button } from "@/lib/utils/button";

export const metadata: Metadata = {
  title: "Blockchain Education",
  description: "Blockchain and digital-asset education for professionals, institutions and the public in Ghana.",
};

const programs = [
  { title: "Blockchain Fundamentals", description: "A thorough introduction to blockchain technology, digital assets and decentralised systems." },
  { title: "Corporate Training", description: "Tailored programmes for organisations looking to understand and apply blockchain technology." },
  { title: "VASP Compliance", description: "Education on Ghana's Virtual Asset Service Provider regulations and compliance requirements." },
  { title: "Web3 & DeFi", description: "Advanced training on decentralised finance, smart contracts and Web3 applications." },
];

const audiences = [
  { title: "General public", desc: "Foundational blockchain knowledge." },
  { title: "Professionals", desc: "Strategic digital-asset awareness." },
  { title: "Financial institutions", desc: "Blockchain for business applications." },
  { title: "Government agencies", desc: "Policy and regulatory alignment." },
  { title: "VASP licence holders", desc: "Compliance-focused education." },
  { title: "Universities", desc: "Curriculum and research collaboration." },
];

export default function BlockchainEducationPage() {
  return (
    <>
      <PageHero
        eyebrow="Blockchain Education"
        title={<>Building Africa&apos;s <em className="font-normal text-teal italic">digital asset</em> future</>}
        intro="Practical blockchain and digital-asset education for Ghana's professionals, institutions and public, aligned with the country's VASP framework."
        aside={
          <FactCard
            title="Credentials"
            facts={[
              { value: "VASP", label: "Aligned with Ghana's framework" },
              { value: "8+ years", label: "Blockchain experience" },
              { value: "CFA", label: "Chartered credentials" },
            ]}
          />
        }
      >
        <Link href="/contact" className={button("primary")}>
          Request training <Arrow />
        </Link>
        <Link href="#programs" className={button("ghost")}>
          View programmes
        </Link>
      </PageHero>

      <section id="programs" className="section-y scroll-mt-20">
        <div className="container-page">
          <SectionHead
            index="01"
            eyebrow="Programmes"
            title="Informed, responsible, compliant adoption"
            intro="Promoting the informed and compliant adoption of blockchain technology across Ghana and beyond."
            align="split"
          />
          <NumberedList items={programs} />
        </div>
      </section>

      <Split
        eyebrow="Audience"
        title="Who we serve"
        body="Programmes tailored for every audience, from first-time learners to institutional stakeholders, all aligned with Ghana's regulatory framework."
        items={audiences}
      />

      <section className="py-14">
        <div className="container-page">
          <Reveal className="flex flex-col gap-3 rounded-3xl border border-line p-6 md:flex-row md:gap-8 md:p-8">
            <p className="eyebrow shrink-0 text-burgundy md:w-40 md:pt-1">Regulatory disclosure</p>
            <p className="text-sm leading-relaxed text-muted">{serviceCategories.blockchainEducation.disclaimer}</p>
          </Reveal>
        </div>
      </section>

      <CTA
        title="Ready to upskill your team?"
        body="Get in touch to discuss a training programme tailored to your organisation's needs."
        primary={{ href: "/contact", label: "Request a consultation" }}
        secondary={{ href: "/services/investment-advisory", label: "Investment advisory" }}
      />
    </>
  );
}
