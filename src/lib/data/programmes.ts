export type Programme = {
  code: string;
  title: string;
  level: "Foundation" | "Practitioner" | "Executive" | "Open";
  format: string;
  audience: string;
  covers: string[];
};

export const programmes: Programme[] = [
  {
    code: "CA 101",
    title: "Blockchain & Digital Assets Fundamentals",
    level: "Foundation",
    format: "Course",
    audience: "Beginners, professionals, entrepreneurs and students",
    covers: ["How blockchains work", "Digital assets & tokenisation", "Web3 and DeFi use cases", "Risks, scams & consumer protection"],
  },
  {
    code: "CA 201",
    title: "Blockchain Rails for Banks",
    level: "Practitioner",
    format: "Workshop",
    audience: "Bank and fintech teams",
    covers: ["SWIFT-connected VASP partnerships", "Stablecoins & CBDCs on existing infrastructure", "Tokenised funds", "Compliance requirements"],
  },
  {
    code: "CA 210",
    title: "VASP Compliance Education",
    level: "Practitioner",
    format: "Certificate course",
    audience: "Exchanges, wallets and fintechs",
    covers: ["Ghana’s VASP framework", "Licensing obligations", "Compliance basics", "Governance & risk"],
  },
  {
    code: "CA 301",
    title: "Corporate & Institutional Training",
    level: "Executive",
    format: "Tailored workshop",
    audience: "Financial institutions, corporates, government agencies and NGOs",
    covers: ["Blockchain for business", "Digital-asset policy awareness", "Emerging-tech strategy", "Regulatory alignment"],
  },
  {
    code: "Open",
    title: "Blockchain Literacy Series",
    level: "Open",
    format: "Monthly seminar & webinar",
    audience: "The public",
    covers: ["Plain-language explainers", "Spotting scams", "What the rules mean for you"],
  },
];
