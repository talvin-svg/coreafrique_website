import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/home/CTA";
import { Arrow } from "@/components/ui/Arrow";
import { FactCard, Split } from "@/components/ui/FactRow";
import { NumberedList } from "@/components/ui/NumberedList";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { button } from "@/lib/utils/button";

export const metadata: Metadata = {
  title: "Investment Advisory",
  description: "Bespoke advisory for startups, SMEs and investors entering Africa's digital economy.",
};

const services = [
  {
    title: "Investment Readiness & Capital Structuring",
    description: "Prepare your business for fundraising with due diligence, financial modelling, and investor-ready documentation.",
  },
  {
    title: "Blockchain & Digital Asset Advisory",
    description: "Navigate the digital asset landscape with guidance on tokenisation, DeFi strategy, and Web3 integration.",
  },
  {
    title: "Market Entry & Growth Strategy",
    description: "Expand into African markets with localised strategies, regulatory insight, and partnership development.",
  },
  {
    title: "Financial Modelling & Valuation",
    description: "Robust models and valuations that stand up to investor scrutiny and support strategic decisions.",
  },
];

export default function InvestmentAdvisoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Investment Advisory"
        title={<>Strategic advisory for Africa&apos;s <em className="font-normal text-teal italic">digital economy</em></>}
        intro="Bespoke advisory for startups, SMEs, and investors entering Africa's digital economy. From capital structuring to market entry strategy."
        aside={
          <FactCard
            title="Credentials"
            facts={[
              { value: "14+ years", label: "Advisory experience" },
              { value: "CFA", label: "Chartered credentials" },
              { value: "MBA", label: "Schulich School of Business" },
            ]}
          />
        }
      >
        <Link href="/contact" className={button("primary")}>
          Schedule a consultation <Arrow />
        </Link>
      </PageHero>

      <section className="section-y">
        <div className="container-page">
          <SectionHead
            index="01"
            eyebrow="What we offer"
            title="Hands-on, research-driven advisory"
            intro="Aligned with regulatory realities and the opportunities in front of you."
            align="split"
          />
          <NumberedList items={services} />
        </div>
      </section>

      <Split
        eyebrow="Why Core Afrique"
        title="Local expertise, global standards"
        body="We combine global investment practice with deep local knowledge. As a wholly Ghanaian-owned firm, we bring authentic African market expertise to international standards."
        items={[
          { title: "Regulatory alignment", desc: "Built around Ghana's VASP framework and regulatory guidelines." },
          { title: "Deep networks", desc: "Established relationships with regulators, investors and industry players." },
          { title: "Proven track record", desc: "14+ years of experience in African financial markets." },
          { title: "Bilingual reach", desc: "English and French, across anglophone and francophone markets." },
        ]}
      />

      <div className="pt-20 lg:pt-28">
        <CTA
          title="Ready to start?"
          body="Schedule a consultation and discover how we can support your business in Africa's digital economy."
          primary={{ href: "/contact", label: "Book a consultation" }}
          secondary={{ href: "/services/blockchain-education", label: "Blockchain education" }}
        />
      </div>
    </>
  );
}
