export type CompanyProfile = {
  id: string;
  name: string;
  website: string;
  founded: string;
  valuation: string;
  series: string;
  description: string;
  /** Alternate holding names that map to this profile */
  aliases?: string[];
};

/**
 * Profiles for private (and recently public) companies held by these funds.
 * Valuations / rounds are from public reporting as of mid-2026 and may change.
 */
export const companies: CompanyProfile[] = [
  {
    id: "openai",
    name: "OpenAI",
    website: "https://openai.com",
    founded: "2015",
    valuation: "~$852B",
    series: "March 2026 round",
    description:
      "Builds frontier foundation models and products including ChatGPT, the API platform, and enterprise AI tooling used by developers and businesses worldwide.",
  },
  {
    id: "anthropic",
    name: "Anthropic",
    website: "https://www.anthropic.com",
    founded: "2021",
    valuation: "~$900B",
    series: "Series H / IPO track",
    description:
      "AI safety and research company behind the Claude family of models, focused on reliable, steerable assistants for consumers and enterprises.",
  },
  {
    id: "databricks",
    name: "Databricks",
    website: "https://www.databricks.com",
    founded: "2013",
    valuation: "~$134B",
    series: "Series L",
    description:
      "Unified lakehouse platform for data engineering, analytics, and AI/ML workloads—helping enterprises store, govern, and train models on their data.",
  },
  {
    id: "spacex",
    name: "SpaceX",
    website: "https://www.spacex.com",
    founded: "2002",
    valuation: "~$1.75T (IPO)",
    series: "Public (SPCX, Jun 2026)",
    description:
      "Designs, manufactures, and launches rockets and spacecraft; operates Starlink broadband and is expanding into large-scale AI compute.",
  },
  {
    id: "stripe",
    name: "Stripe",
    website: "https://stripe.com",
    founded: "2010",
    valuation: "~$159B",
    series: "Tender / late-stage",
    description:
      "Financial infrastructure for the internet—payments, billing, treasury, and money-movement APIs used by startups through large enterprises.",
  },
  {
    id: "anduril",
    name: "Anduril",
    website: "https://www.anduril.com",
    founded: "2017",
    valuation: "~$61B",
    series: "Series H",
    description:
      "Defense technology company building autonomous systems, sensors, and software (Lattice) for national security and border missions.",
  },
  {
    id: "ramp",
    name: "Ramp",
    website: "https://ramp.com",
    founded: "2019",
    valuation: "~$32B",
    series: "Series E+",
    description:
      "Corporate finance platform combining cards, expense management, bill pay, travel, and treasury to help finance teams control spend.",
  },
  {
    id: "revolut",
    name: "Revolut",
    website: "https://www.revolut.com",
    founded: "2015",
    valuation: "~$75B",
    series: "Late-stage / S-1 track",
    description:
      "Global neobank offering accounts, cards, FX, savings, and investing to consumers and businesses across dozens of countries.",
  },
  {
    id: "mercor",
    name: "Mercor",
    website: "https://mercor.com",
    founded: "2023",
    valuation: "~$10–20B",
    series: "Series C / D talks",
    description:
      "AI talent marketplace that connects domain experts with labs and enterprises to train, evaluate, and improve frontier models.",
  },
  {
    id: "airwallex",
    name: "Airwallex",
    website: "https://www.airwallex.com",
    founded: "2015",
    valuation: "~$11B",
    series: "Series F+",
    description:
      "Cross-border payments and financial platform for businesses—multi-currency accounts, cards, payouts, and embedded finance APIs.",
  },
  {
    id: "boom",
    name: "Boom Supersonic",
    website: "https://boomsupersonic.com",
    founded: "2014",
    valuation: "~$1.5B",
    series: "Series C+",
    description:
      "Building the Overture supersonic airliner and Symphony engines, with adjacent turbine tech aimed at powering AI data centers.",
    aliases: ["Boom Technology", "Boom Supersonic"],
  },
  {
    id: "canva",
    name: "Canva",
    website: "https://www.canva.com",
    founded: "2012",
    valuation: "~$42–75B",
    series: "Late-stage secondary",
    description:
      "Visual communication platform that lets individuals and teams design presentations, social content, video, and marketing assets.",
  },
  {
    id: "oura",
    name: "Oura",
    website: "https://ouraring.com",
    founded: "2013",
    valuation: "~$5B+",
    series: "Series D+",
    description:
      "Maker of the Oura Ring—wearable hardware and software for sleep, recovery, and readiness insights.",
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    website: "https://elevenlabs.io",
    founded: "2022",
    valuation: "~$6B+",
    series: "Series C",
    description:
      "AI voice research company offering lifelike speech synthesis, voice cloning, and conversational voice agents in 70+ languages.",
  },
  {
    id: "epic",
    name: "Epic Games",
    website: "https://www.epicgames.com",
    founded: "1991",
    valuation: "~$32B",
    series: "Late-stage / secondary",
    description:
      "Creator of Unreal Engine and Fortnite; builds games, creator tools, and the Epic Games Store ecosystem.",
  },
  {
    id: "flock",
    name: "Flock Safety",
    website: "https://www.flocksafety.com",
    founded: "2017",
    valuation: "~$7B+",
    series: "Series F+",
    description:
      "Public-safety technology company deploying license-plate readers, cameras, and drones used by police and private communities.",
  },
  {
    id: "vanta",
    name: "Vanta",
    website: "https://www.vanta.com",
    founded: "2018",
    valuation: "~$4B+",
    series: "Series C+",
    description:
      "Automated security and compliance platform that helps companies achieve and maintain SOC 2, ISO, HIPAA, and similar frameworks.",
  },
  {
    id: "loyal",
    name: "Loyal",
    website: "https://www.loyal.com",
    founded: "2019",
    valuation: "Private (undisclosed)",
    series: "Series B+",
    description:
      "Veterinary biotech developing medicines aimed at extending healthy lifespan in dogs.",
  },
  {
    id: "servicetitan",
    name: "ServiceTitan",
    website: "https://www.servicetitan.com",
    founded: "2012",
    valuation: "Public (TTAN)",
    series: "Public (2024)",
    description:
      "Software platform for residential and commercial trade contractors—scheduling, CRM, payments, and operations.",
  },
  {
    id: "dbt",
    name: "dbt / Fivetran",
    website: "https://www.getdbt.com",
    founded: "2016 / 2012",
    valuation: "Combined private marks",
    series: "Late-stage",
    description:
      "Data infrastructure pair: dbt for analytics engineering transforms and Fivetran for automated data pipelines into warehouses.",
  },
  {
    id: "inspectify",
    name: "Inspectify",
    website: "https://www.inspectify.com",
    founded: "2019",
    valuation: "Private (early)",
    series: "Series A+",
    description:
      "Proptech marketplace coordinating property inspections for real-estate transactions and portfolios.",
  },
  {
    id: "shield-ai",
    name: "Shield AI",
    website: "https://shield.ai",
    founded: "2015",
    valuation: "~$12.7B",
    series: "Series G",
    description:
      "Defense AI company building Hivemind autonomy software and aircraft such as V-BAT and X-BAT for GPS-denied missions.",
  },
  {
    id: "openevidence",
    name: "OpenEvidence",
    website: "https://www.openevidence.com",
    founded: "2021",
    valuation: "Private (growth)",
    series: "Series B+",
    description:
      "Medical AI search and clinical decision support used by physicians to query peer-reviewed medical literature.",
  },
  {
    id: "chaos",
    name: "Chaos Industries",
    website: "https://www.chaosindustries.com",
    founded: "2022",
    valuation: "Private (growth)",
    series: "Series D",
    description:
      "Defense hardware company building advanced sensing and electronic-warfare systems for national security customers.",
  },
  {
    id: "beast",
    name: "Beast Industries",
    website: "https://www.beastindustries.com",
    founded: "2022",
    valuation: "Private",
    series: "Series C",
    description:
      "Consumer media and commerce company tied to MrBeast’s brand ecosystem across digital content and products.",
  },
  {
    id: "hermeus",
    name: "Hermeus",
    website: "https://www.hermeus.com",
    founded: "2018",
    valuation: "~$1B+",
    series: "Series C",
    description:
      "Hypersonic aircraft company developing Mach-capable planes for defense and eventual commercial routes.",
  },
  {
    id: "tenstorrent",
    name: "Tenstorrent",
    website: "https://tenstorrent.com",
    founded: "2016",
    valuation: "~$2B+",
    series: "Series D / notes",
    description:
      "AI hardware company designing RISC-V based chips and systems for training and inference workloads.",
  },
  {
    id: "general-intuition",
    name: "General Intuition",
    website: "https://www.generalintuition.com",
    founded: "2024",
    valuation: "Private (early)",
    series: "Series A",
    description:
      "Early-stage AI company building systems aimed at general reasoning and agentic capabilities.",
  },
  {
    id: "skild",
    name: "Skild AI",
    website: "https://www.skild.ai",
    founded: "2023",
    valuation: "~$4B+",
    series: "Series C",
    description:
      "Robotics foundation-model company training general-purpose brains for robots across form factors.",
  },
  {
    id: "monzo",
    name: "Monzo",
    website: "https://monzo.com",
    founded: "2015",
    valuation: "~$8B",
    series: "Late-stage / IPO track",
    description:
      "UK digital bank offering consumer and business accounts, cards, budgeting tools, and lending.",
  },
  {
    id: "redwood",
    name: "Redwood Materials",
    website: "https://www.redwoodmaterials.com",
    founded: "2017",
    valuation: "~$5B+",
    series: "Series D+",
    description:
      "Battery recycling and materials company recovering lithium, cobalt, nickel, and copper for the EV supply chain.",
  },
  {
    id: "vast",
    name: "Vast",
    website: "https://www.vastspace.com",
    founded: "2021",
    valuation: "Private",
    series: "Series A",
    description:
      "Space company developing Haven-1 and next-generation commercial space stations.",
  },
  {
    id: "astranis",
    name: "Astranis",
    website: "https://www.astranis.com",
    founded: "2015",
    valuation: "~$1.6B+",
    series: "Series D / E",
    description:
      "Builds small geostationary satellites that deliver broadband to underserved regions and enterprises.",
  },
  {
    id: "kraken",
    name: "Payward (Kraken)",
    website: "https://www.kraken.com",
    founded: "2011",
    valuation: "~$15B+",
    series: "Late-stage",
    description:
      "Cryptocurrency exchange and financial services platform for trading, custody, and crypto banking products.",
  },
  {
    id: "vercel",
    name: "Vercel",
    website: "https://vercel.com",
    founded: "2015",
    valuation: "~$3.25B+",
    series: "Series E",
    description:
      "Frontend cloud platform for deploying web apps—best known for Next.js, edge networking, and developer experience.",
  },
  {
    id: "classdojo",
    name: "ClassDojo",
    website: "https://www.classdojo.com",
    founded: "2011",
    valuation: "~$1B+",
    series: "Series D",
    description:
      "Education communication platform connecting teachers, students, and families with classroom tools and messaging.",
  },
  {
    id: "axiom",
    name: "Axiom Space",
    website: "https://www.axiomspace.com",
    founded: "2016",
    valuation: "~$2B+",
    series: "Series C",
    description:
      "Commercial space company building private space stations and flying astronaut missions to low Earth orbit.",
  },
  {
    id: "chime",
    name: "Chime",
    website: "https://www.chime.com",
    founded: "2013",
    valuation: "~$25B+",
    series: "Late-stage",
    description:
      "U.S. neobank offering fee-light checking and savings accounts, debit cards, and early direct deposit for consumers.",
  },
  {
    id: "supabase",
    name: "Supabase",
    website: "https://supabase.com",
    founded: "2020",
    valuation: "~$2B+",
    series: "Series C",
    description:
      "Open-source Firebase alternative providing Postgres databases, auth, storage, and realtime APIs for developers.",
  },
  {
    id: "figure",
    name: "Figure AI",
    website: "https://www.figure.ai",
    founded: "2022",
    valuation: "~$39B+",
    series: "Series C+",
    description:
      "Humanoid robotics company building general-purpose robots for manufacturing, logistics, and labor automation.",
  },
  {
    id: "ayar",
    name: "Ayar Labs",
    website: "https://www.ayarlabs.com",
    founded: "2015",
    valuation: "~$1B+",
    series: "Series C+",
    description:
      "Optical I/O chip company replacing copper interconnects with light-based links for AI and HPC systems.",
  },
  {
    id: "kalshi",
    name: "Kalshi",
    website: "https://kalshi.com",
    founded: "2018",
    valuation: "~$2B+",
    series: "Series C+",
    description:
      "CFTC-regulated event exchange where users trade contracts on economic indicators, politics, and real-world outcomes.",
  },
  {
    id: "neuralink",
    name: "Neuralink",
    website: "https://neuralink.com",
    founded: "2016",
    valuation: "~$9B+",
    series: "Series D+",
    description:
      "Brain–computer interface company developing implantable devices to restore communication and control for patients.",
  },
  {
    id: "xenergy",
    name: "X-Energy",
    website: "https://x-energy.com",
    founded: "2009",
    valuation: "~$3B+",
    series: "Late-stage",
    description:
      "Advanced nuclear company designing Xe-100 small modular reactors and TRISO-X fuel for clean power generation.",
  },
  {
    id: "hydra",
    name: "Hydra Host",
    website: "https://hydra.host",
    founded: "2023",
    valuation: "Private (early)",
    series: "Seed / Series A",
    description:
      "Distributed GPU cloud aggregating underutilized compute for AI training and inference workloads.",
  },
];

const byName = new Map<string, CompanyProfile>();
for (const c of companies) {
  byName.set(c.name.toLowerCase(), c);
  for (const alias of c.aliases ?? []) {
    byName.set(alias.toLowerCase(), c);
  }
}

export function getCompanyByHoldingName(name: string): CompanyProfile | null {
  if (/^cash\b/i.test(name) || /other holdings/i.test(name) || /^yc /i.test(name)) {
    return null;
  }
  return byName.get(name.toLowerCase()) ?? null;
}

export function isSelectableHolding(name: string): boolean {
  return getCompanyByHoldingName(name) !== null;
}
