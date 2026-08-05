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
  {
    id: "rvii-shortwave-communications",
    name: "Shortwave Communications",
    website: "https://www.google.com/search?q=Shortwave+Communications+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI agents that own work end to end.",
  },
  {
    id: "rvii-limrun",
    name: "Limrun",
    website: "https://www.google.com/search?q=Limrun+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "Series Seed-7 Preferred, Series Seed Preferred",
    description:
      "iOS and Android cloud sandboxes for AI agents.",
  },
  {
    id: "rvii-adialante",
    name: "Adialante",
    website: "https://www.google.com/search?q=Adialante+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Accessible MRI- based cancer screening.",
  },
  {
    id: "rvii-agentic-fabriq",
    name: "Agentic Fabriq",
    website: "https://www.google.com/search?q=Agentic+Fabriq+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Control plane for AI agents.",
  },
  {
    id: "rvii-amboras",
    name: "Amboras",
    website: "https://www.google.com/search?q=Amboras+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI-native e- commerce platform.",
  },
  {
    id: "rvii-anoria",
    name: "Anoria",
    website: "https://www.google.com/search?q=Anoria+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Emotion-reading wearable for improving EQ.",
  },
  {
    id: "rvii-apex-flux",
    name: "Apex Flux",
    website: "https://www.google.com/search?q=Apex+Flux+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI agents for complex scheduling coordination.",
  },
  {
    id: "rvii-apollo-atomics",
    name: "Apollo Atomics",
    website: "https://www.google.com/search?q=Apollo+Atomics+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Ultra-compact nuclear reactors.",
  },
  {
    id: "rvii-arga-labs",
    name: "Arga Labs",
    website: "https://www.google.com/search?q=Arga+Labs+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Real-world sandboxes for testing agents and agent- facing software.",
  },
  {
    id: "rvii-arzana",
    name: "Arzana",
    website: "https://www.google.com/search?q=Arzana+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Autonomous ERP for manufacturers.",
  },
  {
    id: "rvii-aseon-labs",
    name: "Aseon Labs",
    website: "https://www.google.com/search?q=Aseon+Labs+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Robotic pit stops for self-driving cars.",
  },
  {
    id: "rvii-asimov-robotics",
    name: "Asimov Robotics",
    website: "https://www.google.com/search?q=Asimov+Robotics+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Human movement data for humanoid robots.",
  },
  {
    id: "rvii-autumn-ai",
    name: "Autumn AI",
    website: "https://www.google.com/search?q=Autumn+AI+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Real-time prospect signals for outbound sales.",
  },
  {
    id: "rvii-avea-robotics",
    name: "Avea Robotics",
    website: "https://www.google.com/search?q=Avea+Robotics+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Human-in-the-loop teleoperation for robots.",
  },
  {
    id: "rvii-axionorbital-space",
    name: "AxionOrbital Space",
    website: "https://www.google.com/search?q=AxionOrbital+Space+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Foundation models for 24/7 Earth observation.",
  },
  {
    id: "rvii-biostack-platforms",
    name: "BioStack Platforms",
    website: "https://www.google.com/search?q=BioStack+Platforms+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Real-world training environments for healthcare AI.",
  },
  {
    id: "rvii-caretta",
    name: "Caretta",
    website: "https://www.google.com/search?q=Caretta+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Real-time AI for sales calls.",
  },
  {
    id: "rvii-jinba",
    name: "Jinba",
    website: "https://www.google.com/search?q=Jinba+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Chat-based automation for enterprise workflows.",
  },
  {
    id: "rvii-catchback-cards",
    name: "CatchBack Cards",
    website: "https://www.google.com/search?q=CatchBack+Cards+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Platform for creating and ripping digital collectible packs.",
  },
  {
    id: "rvii-celltype",
    name: "CellType",
    website: "https://www.google.com/search?q=CellType+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Agentic drug discovery on simulated human biology.",
  },
  {
    id: "rvii-complir",
    name: "Complir",
    website: "https://www.google.com/search?q=Complir+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI-powered compliance for physical products.",
  },
  {
    id: "rvii-crosslayer-labs",
    name: "Crosslayer Labs",
    website: "https://www.google.com/search?q=Crosslayer+Labs+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Protection and monitoring for websites and APIs.",
  },
  {
    id: "rvii-crow",
    name: "Crow",
    website: "https://www.google.com/search?q=Crow+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI platform for commercial real estate.",
  },
  {
    id: "rvii-cumulus-compute-labs",
    name: "Cumulus Compute Labs",
    website: "https://www.google.com/search?q=Cumulus+Compute+Labs+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Serverless GPU cloud for fast multimodal inference.",
  },
  {
    id: "rvii-daymi",
    name: "Daymi",
    website: "https://www.google.com/search?q=Daymi+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI agents automating customer success.",
  },
  {
    id: "rvii-didit-identity",
    name: "Didit Identity",
    website: "https://www.google.com/search?q=Didit+Identity+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Identity verification and fraud infrastructure.",
  },
  {
    id: "rvii-dronetector",
    name: "DroneTector",
    website: "https://www.google.com/search?q=DroneTector+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Detection and tracking for small drones.",
  },
  {
    id: "rvii-eden-robotics",
    name: "Eden Robotics",
    website: "https://www.google.com/search?q=Eden+Robotics+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Multi-use autonomous robots sold as a service.",
  },
  {
    id: "rvii-expanse-compute",
    name: "Expanse Compute",
    website: "https://www.google.com/search?q=Expanse+Compute+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Intelligence layer that unlocks wasted GPU capacity.",
  },
  {
    id: "rvii-formative-intelligence",
    name: "Formative Intelligence",
    website: "https://www.google.com/search?q=Formative+Intelligence+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Fan-subscription platform for AI- original films and series.",
  },
  {
    id: "rvii-synthetic-sciences",
    name: "Synthetic Sciences",
    website: "https://www.google.com/search?q=Synthetic+Sciences+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Foundation models for scientific research.",
  },
  {
    id: "rvii-instaagent",
    name: "InstaAgent",
    website: "https://www.google.com/search?q=InstaAgent+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Persona-scaled marketing campaigns for consumer brands.",
  },
  {
    id: "rvii-jigsawstack",
    name: "JigsawStack",
    website: "https://www.google.com/search?q=JigsawStack+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI model for high- accuracy deterministic tasks.",
  },
  {
    id: "rvii-kelai-tech",
    name: "KelAI Tech",
    website: "https://www.google.com/search?q=KelAI+Tech+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Autonomous AI quant for funds and traders.",
  },
  {
    id: "rvii-keyframe-labs",
    name: "Keyframe Labs",
    website: "https://www.google.com/search?q=Keyframe+Labs+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Lifelike AI avatars for agent video calls.",
  },
  {
    id: "rvii-klaimee-labs",
    name: "Klaimee Labs",
    website: "https://www.google.com/search?q=Klaimee+Labs+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Liability insurance for AI agents.",
  },
  {
    id: "rvii-known-quantity-labs",
    name: "Known Quantity Labs",
    website: "https://www.google.com/search?q=Known+Quantity+Labs+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Institutional infrastructure for prediction markets.",
  },
  {
    id: "rvii-lambda-systems",
    name: "Lambda Systems",
    website: "https://www.google.com/search?q=Lambda+Systems+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Payments infrastructure for voice agents.",
  },
  {
    id: "rvii-laminar-run",
    name: "Laminar Run",
    website: "https://www.google.com/search?q=Laminar+Run+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Scalable automation for Windows desktop apps.",
  },
  {
    id: "rvii-legalos",
    name: "LegalOS",
    website: "https://www.google.com/search?q=LegalOS+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI-native immigration law firm.",
  },
  {
    id: "rvii-lumius-imaging",
    name: "Lumius Imaging",
    website: "https://www.google.com/search?q=Lumius+Imaging+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Fast, accessible 3D ultrasound anyone can use.",
  },
  {
    id: "rvii-matforge",
    name: "Matforge",
    website: "https://www.google.com/search?q=Matforge+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI scientists for semiconductor materials discovery.",
  },
  {
    id: "rvii-maywood-ai",
    name: "Maywood AI",
    website: "https://www.google.com/search?q=Maywood+AI+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Finance-compliant proactive AI running 24/7.",
  },
  {
    id: "rvii-autositu",
    name: "AutoSitu",
    website: "https://www.google.com/search?q=AutoSitu+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI-native workspace for development plan reviews.",
  },
  {
    id: "rvii-opalite-health",
    name: "Opalite Health",
    website: "https://www.google.com/search?q=Opalite+Health+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI translation for healthcare providers and patients.",
  },
  {
    id: "rvii-ornadyne",
    name: "Ornadyne",
    website: "https://www.google.com/search?q=Ornadyne+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Robotic birds for surveillance.",
  },
  {
    id: "rvii-oxus-ai",
    name: "Oxus AI",
    website: "https://www.google.com/search?q=Oxus+AI+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI automation for internal audit workflows.",
  },
  {
    id: "rvii-panta-insurance-solutions",
    name: "Panta Insurance Solutions",
    website: "https://www.google.com/search?q=Panta+Insurance+Solutions+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI-native commercial insurance brokerage.",
  },
  {
    id: "rvii-plena",
    name: "Plena",
    website: "https://www.google.com/search?q=Plena+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI operating system for specialty medicine practices.",
  },
  {
    id: "rvii-prana-ai",
    name: "Prana AI",
    website: "https://www.google.com/search?q=Prana+AI+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI primary care doctor in your pocket.",
  },
  {
    id: "rvii-prototyping",
    name: "Prototyping",
    website: "https://www.google.com/search?q=Prototyping+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Autonomous manufacturing for mechanical parts.",
  },
  {
    id: "rvii-qomplement",
    name: "Qomplement",
    website: "https://www.google.com/search?q=Qomplement+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Agentic ERP for supply chain operations.",
  },
  {
    id: "rvii-reasonblocks",
    name: "ReasonBlocks",
    website: "https://www.google.com/search?q=ReasonBlocks+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Runtime layer for AI agents.",
  },
  {
    id: "rvii-relay-innovations",
    name: "Relay Innovations",
    website: "https://www.google.com/search?q=Relay+Innovations+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Phone numbers for AI agents.",
  },
  {
    id: "rvii-replicas-group",
    name: "Replicas Group",
    website: "https://www.google.com/search?q=Replicas+Group+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Cloud infrastructure for running coding agents.",
  },
  {
    id: "rvii-rmj-labs",
    name: "RMJ Labs",
    website: "https://www.google.com/search?q=RMJ+Labs+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI agents that build personal injury cases.",
  },
  {
    id: "rvii-rudus",
    name: "Rudus",
    website: "https://www.google.com/search?q=Rudus+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI takeoffs and estimation for concrete contractors.",
  },
  {
    id: "rvii-ruma",
    name: "Ruma",
    website: "https://www.google.com/search?q=Ruma+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Operations stack for biologic infusion clinics.",
  },
  {
    id: "rvii-samora-ai",
    name: "Samora AI",
    website: "https://www.google.com/search?q=Samora+AI+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Multilingual AI voice agents.",
  },
  {
    id: "rvii-sarah-ai",
    name: "Sarah AI",
    website: "https://www.google.com/search?q=Sarah+AI+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Context layer for AI- native CPG brands.",
  },
  {
    id: "rvii-second-stage-labs",
    name: "Second Stage Labs",
    website: "https://www.google.com/search?q=Second+Stage+Labs+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Communication infrastructure for AI agents.",
  },
  {
    id: "rvii-sharedgenes",
    name: "SharedGenes",
    website: "https://www.google.com/search?q=SharedGenes+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI health assistant for chronic illness.",
  },
  {
    id: "rvii-shotwell",
    name: "Shotwell",
    website: "https://www.google.com/search?q=Shotwell+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Observability layer for robotics.",
  },
  {
    id: "rvii-silmaril-security",
    name: "Silmaril Security",
    website: "https://www.google.com/search?q=Silmaril+Security+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Runtime security for self-improving AI.",
  },
  {
    id: "rvii-smol-machines",
    name: "Smol Machines",
    website: "https://www.google.com/search?q=Smol+Machines+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Portable, self- contained virtual machines for shipping software.",
  },
  {
    id: "rvii-sparkley",
    name: "Sparkley",
    website: "https://www.google.com/search?q=Sparkley+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI agents that grow revenue for home services businesses.",
  },
  {
    id: "rvii-speedtrain",
    name: "Speedtrain",
    website: "https://www.google.com/search?q=Speedtrain+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI systems that run AI infrastructure.",
  },
  {
    id: "rvii-spotpay",
    name: "SpotPay",
    website: "https://www.google.com/search?q=SpotPay+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Global stablecoin bank account.",
  },
  {
    id: "rvii-surtr-defense-systems",
    name: "Surtr Defense Systems",
    website: "https://www.google.com/search?q=Surtr+Defense+Systems+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Hardware-agnostic operating system for drone defense.",
  },
  {
    id: "rvii-tenet-industries",
    name: "Tenet Industries",
    website: "https://www.google.com/search?q=Tenet+Industries+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Low-cost mass- producible defense systems.",
  },
  {
    id: "rvii-terminal-use",
    name: "Terminal Use",
    website: "https://www.google.com/search?q=Terminal+Use+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Orchestration platform for background agents.",
  },
  {
    id: "rvii-the-general-aviation-company",
    name: "The General Aviation Company",
    website: "https://www.google.com/search?q=The+General+Aviation+Company+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "New ATC (Air Traffic Control) system connecting aircraft to the internet.",
  },
  {
    id: "rvii-unifold",
    name: "Unifold",
    website: "https://www.google.com/search?q=Unifold+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Multi-chain deposit and payment infrastructure.",
  },
  {
    id: "rvii-unilabs",
    name: "Unilabs",
    website: "https://www.google.com/search?q=Unilabs+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI voice agents for on-premises telephony.",
  },
  {
    id: "rvii-veriad",
    name: "Veriad",
    website: "https://www.google.com/search?q=Veriad+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI assistant for email and calendar.",
  },
  {
    id: "rvii-visibl-semiconductors",
    name: "Visibl Semiconductors",
    website: "https://www.google.com/search?q=Visibl+Semiconductors+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI agents for faster, lower-cost custom silicon.",
  },
  {
    id: "rvii-voxel-energy",
    name: "Voxel Energy",
    website: "https://www.google.com/search?q=Voxel+Energy+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Data centers powered by solar and repurposed batteries.",
  },
  {
    id: "rvii-voygr-tech",
    name: "Voygr Tech",
    website: "https://www.google.com/search?q=Voygr+Tech+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Place intelligence APIs for AI apps and agents.",
  },
  {
    id: "rvii-workable-solutions",
    name: "Workable Solutions",
    website: "https://www.google.com/search?q=Workable+Solutions+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "AI-native code hosting and development platform.",
  },
  {
    id: "rvii-luel",
    name: "Luel",
    website: "https://www.google.com/search?q=Luel+startup+Y+Combinator",
    founded: "—",
    valuation: "Seed / early-stage (private)",
    series: "SAFE",
    description:
      "Rights-cleared training data from everyday words and actions.",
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
  if (/^cash\b/i.test(name) || /other holdings/i.test(name)) {
    return null;
  }
  return byName.get(name.toLowerCase()) ?? null;
}

export function isSelectableHolding(name: string): boolean {
  return getCompanyByHoldingName(name) !== null;
}
