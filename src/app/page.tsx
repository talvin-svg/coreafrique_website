import { Advisory } from "@/components/home/Advisory";
import { CTA } from "@/components/home/CTA";
import { Hero } from "@/components/home/Hero";
import { Principles } from "@/components/home/Principles";
import { Programmes } from "@/components/home/Programmes";
import { Proof } from "@/components/home/Proof";

export default function Home() {
  return (
    <>
      <Hero />
      <Principles />
      <Programmes />
      <Proof />
      <Advisory />
      <CTA
        title="Bring us into the room."
        body="Tell us who needs to learn, or what your business needs to decide. We'll reply within two business days."
        primary={{ href: "/contact", label: "Start a conversation" }}
        secondary={{ href: "#programmes", label: "See programmes" }}
      />
    </>
  );
}
