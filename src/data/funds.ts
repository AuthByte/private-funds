export type Holding = {
  name: string;
  percentage: number;
  sector: string;
  /** Fair value in USD when disclosed (e.g. RVII N-2/A) */
  fairValueUsd?: number;
};

export type SectorWeight = {
  name: string;
  percentage: number;
};

export type Fund = {
  id: string;
  ticker: string;
  name: string;
  manager: string;
  structure: string;
  exchange: string;
  /** Total annual expense ratio (%), as disclosed */
  expenseRatio: number;
  /** Stated management fee (%) */
  managementFee: number;
  expenseNote?: string;
  /** Latest reported NAV per share */
  nav: number;
  navDate: string;
  /**
   * Market price placeholder — wire to a live quote API later.
   * Values are illustrative recent levels for UI development.
   */
  price: number;
  priceAsOf: string;
  aum: string;
  /** Numeric AUM (USD) used for estimated holding values */
  aumUsd: number;
  inception: string;
  status: "listed" | "ipo_pending";
  logoColor: string;
  description: string;
  website: string;
  holdingsAsOf: string;
  holdingsSource: string;
  holdings: Holding[];
};

/** Aggregate company-level exposure for DXYZ (multiple SPVs rolled up). */
function rollupHoldings(raw: Holding[]): Holding[] {
  const map = new Map<string, Holding>();
  for (const h of raw) {
    const existing = map.get(h.name);
    if (existing) {
      existing.percentage = Number((existing.percentage + h.percentage).toFixed(2));
      if (h.fairValueUsd != null) {
        existing.fairValueUsd = (existing.fairValueUsd ?? 0) + h.fairValueUsd;
      }
    } else {
      map.set(h.name, { ...h });
    }
  }
  return [...map.values()].sort((a, b) => b.percentage - a.percentage);
}

export const funds: Fund[] = [
  {
    id: "rvi",
    ticker: "RVI",
    name: "Robinhood Ventures Fund I",
    manager: "Robinhood Ventures",
    structure: "Closed-end fund",
    exchange: "NYSE",
    expenseRatio: 3.13,
    managementFee: 2.0,
    expenseNote:
      "Six-month ratio of expenses to avg net assets: 1.88% with mgmt-fee waiver; 2.81% without waiver (annualized, Form N-CSRS). Mgmt fee waiver (2%→1%) expired 2026-09-09; full 2% mgmt fee from 2026-09-10.",
    nav: 29.2,
    navDate: "2026-09-30",
    price: 27.8,
    priceAsOf: "Form N-CSRS (share price at 2026-09-30)",
    aum: "~$796M",
    aumUsd: 795730943,
    inception: "2026-03-06",
    status: "listed",
    logoColor: "#00C805",
    description:
      "Concentrated portfolio of late-stage private “frontier” companies, listed for daily NYSE trading with no accreditation requirement.",
    website: "https://robinhood.com/us/en/ventures/rvi/",
    holdingsAsOf: "2026-09-30",
    holdingsSource:
      "SEC Form N-PORT-P / N-CSRS schedule of investments (filed 2026-11-24)",
    holdings: [
      { name: "Databricks", percentage: 13.67, sector: "Data Infrastructure", fairValueUsd: 108745219 },
      { name: "Mercor", percentage: 11.2, sector: "Artificial Intelligence", fairValueUsd: 89121112 },
      { name: "OpenAI", percentage: 9.43, sector: "Artificial Intelligence", fairValueUsd: 74998784 },
      { name: "Revolut", percentage: 9.03, sector: "Fintech", fairValueUsd: 71875795 },
      { name: "Erebor Bank", percentage: 5.89, sector: "Fintech", fairValueUsd: 46862282 },
      { name: "ElevenLabs", percentage: 5.0, sector: "Artificial Intelligence", fairValueUsd: 39761793 },
      { name: "Ramp", percentage: 4.23, sector: "Fintech", fairValueUsd: 33694350 },
      { name: "Airwallex", percentage: 4.03, sector: "Fintech", fairValueUsd: 32053993 },
      { name: "Whatnot", percentage: 3.77, sector: "Consumer", fairValueUsd: 29999091 },
      { name: "Stripe", percentage: 3.74, sector: "Fintech", fairValueUsd: 29752713 },
      { name: "Boom Supersonic", percentage: 3.18, sector: "Aerospace & Defense", fairValueUsd: 25290527 },
      { name: "Crusoe", percentage: 3.14, sector: "Data Infrastructure", fairValueUsd: 25000433 },
      { name: "Canva", percentage: 3.14, sector: "Software", fairValueUsd: 24999928 },
      { name: "Oura", percentage: 3.37, sector: "Healthcare", fairValueUsd: 26829376 },
      { name: "Cash & Equivalents", percentage: 15.72, sector: "Cash", fairValueUsd: 125098968 },
      { name: "Cognition AI", percentage: 1.01, sector: "Artificial Intelligence", fairValueUsd: 8000005 },
      { name: "SpaceX", percentage: 0.95, sector: "Aerospace & Defense", fairValueUsd: 7543000 },
    ],
  },
  {
    id: "rvii",
    ticker: "RVII",
    name: "Robinhood Ventures Fund II",
    manager: "Robinhood Ventures",
    structure: "BDC / Closed-end fund",
    exchange: "NYSE",
    expenseRatio: 3.34,
    managementFee: 2.0,
    expenseNote:
      "Ratio of expenses to average net assets 3.34% for six months ended 2026-09-30 (before incentive fee, Form 10-Q). Management fee 2.00% of net assets; 20% incentive on cumulative realized capital gains (net of losses/unrealized depreciation).",
    nav: 23.21,
    navDate: "2026-09-30",
    price: 21.55,
    priceAsOf: "Form 10-Q (NYSE close 2026-09-30)",
    aum: "~$210M",
    aumUsd: 210433394,
    inception: "2026-08-13",
    status: "listed",
    logoColor: "#0B5F1A",
    description:
      "Early-stage YC-focused private portfolio via mostly $250k–$350k SAFEs; 123 companies at 9/30/26 with most IPO proceeds still in government money market pending deployment.",
    website: "https://robinhood.com/stocks/RVII/",
    holdingsAsOf: "2026-09-30",
    holdingsSource:
      "SEC Form 10-Q schedule of investments (accession 0002131040-26-000013, filed 2026-11-12)",
    holdings: [
      { name: "Tasklet", percentage: 0.5, sector: "Software", fairValueUsd: 1000000 },
      { name: "Dipole Labs", percentage: 0.3, sector: "Software", fairValueUsd: 600000 },
      { name: "Offworld Technologies Pte", percentage: 0.2, sector: "Consumer", fairValueUsd: 350000 },
      { name: "Bloomy Learning", percentage: 0.2, sector: "Consumer", fairValueUsd: 350000 },
      { name: "Agentcard", percentage: 0.2, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Audun", percentage: 0.2, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Financial Datasets", percentage: 0.2, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Luca IQ", percentage: 0.2, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Rapidfolio", percentage: 0.2, sector: "Fintech", fairValueUsd: 350000 },
      { name: "tash cards", percentage: 0.2, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Trade Hobby", percentage: 0.2, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Allia Health", percentage: 0.2, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "Avoca Systems Inc", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Omnition Technologies", percentage: 0.2, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "Prescience", percentage: 0.2, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "Radley AI, Inc", percentage: 0.2, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "RonanRX", percentage: 0.2, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "6thSense AI", percentage: 0.2, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Aerogen Systems", percentage: 0.2, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Applied Electrodynamics", percentage: 0.2, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Cosmic Robotics", percentage: 0.2, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Edgerun Industries", percentage: 0.2, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Impact Drones", percentage: 0.2, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Isengard Industries", percentage: 0.2, sector: "Hardware", fairValueUsd: 350000 },
      { name: "SubVysion", percentage: 0.2, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Agency Tool Company", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Coasty Systems", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Codag", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Context Dev", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "EnactLabs", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Flow Intel Platform", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Fractal Machine Research", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Frontier Computing", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "General Context Labs", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Gud Labs", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "OpenRelay", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Robocurve", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Standard Machines", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Truffle Technologies", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Waddle Laboratories", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Whitespace AI", percentage: 0.2, sector: "Software", fairValueUsd: 350000 },
      { name: "Mass Energy Company", percentage: 0.2, sector: "Energy", fairValueUsd: 350000 },
      { name: "Molagri", percentage: 0.2, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Adialante", percentage: 0.1, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "DeepReach Inc", percentage: 0.1, sector: "Software", fairValueUsd: 350000 },
      { name: "Limrun", percentage: 0.1, sector: "Software", fairValueUsd: 335004 },
      { name: "Didit Identity", percentage: 0.1, sector: "Software", fairValueUsd: 294786 },
      { name: "LegalOS", percentage: 0.1, sector: "Software", fairValueUsd: 270327 },
      { name: "InstaAgent", percentage: 0.1, sector: "Software", fairValueUsd: 267416 },
      { name: "AgentPhone", percentage: 0.1, sector: "Software", fairValueUsd: 267070 },
      { name: "Vela", percentage: 0.1, sector: "Software", fairValueUsd: 263915 },
      { name: "Juno", percentage: 0.1, sector: "Software", fairValueUsd: 260148 },
      { name: "Amboras", percentage: 0.1, sector: "Software", fairValueUsd: 258360 },
      { name: "Voygr Tech", percentage: 0.1, sector: "Software", fairValueUsd: 256602 },
      { name: "Jinba", percentage: 0.1, sector: "Software", fairValueUsd: 254591 },
      { name: "Opalite Health", percentage: 0.1, sector: "Healthcare", fairValueUsd: 252808 },
      { name: "Qomplement", percentage: 0.1, sector: "Software", fairValueUsd: 252074 },
      { name: "Autumn AI", percentage: 0.1, sector: "Software", fairValueUsd: 251784 },
      { name: "Minicor", percentage: 0.1, sector: "Software", fairValueUsd: 251696 },
      { name: "Arga Labs", percentage: 0.1, sector: "Software", fairValueUsd: 251194 },
      { name: "Callab AI", percentage: 0.1, sector: "Artificial Intelligence", fairValueUsd: 251109 },
      { name: "Andco", percentage: 0.1, sector: "Software", fairValueUsd: 250795 },
      { name: "Silmaril Security", percentage: 0.1, sector: "Software", fairValueUsd: 250693 },
      { name: "Prana AI", percentage: 0.1, sector: "Healthcare", fairValueUsd: 250640 },
      { name: "Arzana", percentage: 0.1, sector: "Software", fairValueUsd: 250575 },
      { name: "Maywood AI", percentage: 0.1, sector: "Software", fairValueUsd: 250540 },
      { name: "Replicas Group", percentage: 0.1, sector: "Software", fairValueUsd: 250497 },
      { name: "YouArt", percentage: 0.1, sector: "Consumer", fairValueUsd: 250488 },
      { name: "Cumulus Compute Labs", percentage: 0.1, sector: "Software", fairValueUsd: 250466 },
      { name: "Samora AI", percentage: 0.1, sector: "Software", fairValueUsd: 250466 },
      { name: "Ruma", percentage: 0.1, sector: "Healthcare", fairValueUsd: 250358 },
      { name: "Agentic Fabriq", percentage: 0.1, sector: "Software", fairValueUsd: 250303 },
      { name: "Oxus AI", percentage: 0.1, sector: "Software", fairValueUsd: 250189 },
      { name: "CatchBack Cards", percentage: 0.1, sector: "Consumer", fairValueUsd: 250181 },
      { name: "Lumius Imaging", percentage: 0.1, sector: "Healthcare", fairValueUsd: 250147 },
      { name: "Complir", percentage: 0.1, sector: "Software", fairValueUsd: 250142 },
      { name: "Corvera", percentage: 0.1, sector: "Software", fairValueUsd: 250099 },
      { name: "Veriad", percentage: 0.1, sector: "Software", fairValueUsd: 250080 },
      { name: "Interfaze", percentage: 0.1, sector: "Software", fairValueUsd: 250058 },
      { name: "Robby", percentage: 0.1, sector: "Software", fairValueUsd: 250039 },
      { name: "Keyframe Labs", percentage: 0.1, sector: "Software", fairValueUsd: 250034 },
      { name: "Synthetic Sciences", percentage: 0.1, sector: "Software", fairValueUsd: 250019 },
      { name: "Panta Insurance", percentage: 0.1, sector: "Fintech", fairValueUsd: 250009 },
      { name: "AxionOrbital Space", percentage: 0.1, sector: "Hardware", fairValueUsd: 250001 },
      { name: "Anoria", percentage: 0.1, sector: "Consumer", fairValueUsd: 250000 },
      { name: "Voxel Energy", percentage: 0.1, sector: "Energy", fairValueUsd: 250000 },
      { name: "KelAI Tech", percentage: 0.1, sector: "Fintech", fairValueUsd: 250000 },
      { name: "Klaimee Labs", percentage: 0.1, sector: "Fintech", fairValueUsd: 250000 },
      { name: "Maven", percentage: 0.1, sector: "Fintech", fairValueUsd: 250000 },
      { name: "SpotPay", percentage: 0.1, sector: "Fintech", fairValueUsd: 250000 },
      { name: "Unifold", percentage: 0.1, sector: "Fintech", fairValueUsd: 250000 },
      { name: "CellType", percentage: 0.1, sector: "Healthcare", fairValueUsd: 250000 },
      { name: "Apollo Atomics", percentage: 0.1, sector: "Hardware", fairValueUsd: 250000 },
      { name: "Aseon Labs", percentage: 0.1, sector: "Hardware", fairValueUsd: 250000 },
      { name: "Eden Robotics", percentage: 0.1, sector: "Hardware", fairValueUsd: 250000 },
      { name: "Ornadyne", percentage: 0.1, sector: "Hardware", fairValueUsd: 250000 },
      { name: "Tenet Industries", percentage: 0.1, sector: "Hardware", fairValueUsd: 250000 },
      { name: "The General Aviation Company", percentage: 0.1, sector: "Aerospace & Defense", fairValueUsd: 250000 },
      { name: "Asimov Robotics", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "BioStack Platforms", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Caretta", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Crosslayer Labs", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Crow", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Pollen", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Milliray", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Expanse Compute", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Discovered Materials", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "MirageDoodle", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Plena", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Praxis Services Inc", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "ReasonBlocks", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Rudus", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "primitive", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Shotwell", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Smol Machines", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Talking Computers", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Surtr Defense Systems", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Terminal Use", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Visibl Semiconductors", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "/dev/fast", percentage: 0.1, sector: "Software", fairValueUsd: 250000 },
      { name: "Rex AI", percentage: 0.0, sector: "Fintech", fairValueUsd: 100000 },
      { name: "Floracene", percentage: 0.0, sector: "Healthcare", fairValueUsd: 100000 },
      { name: "Luel", percentage: 0.0, sector: "Software", fairValueUsd: 100000 },
      { name: "Cash & Equivalents", percentage: 85.6, sector: "Cash", fairValueUsd: 180213058 },
    ],
  },
  {
    id: "dxyz",
    ticker: "DXYZ",
    name: "Destiny Tech100",
    manager: "DX Advisors",
    structure: "Closed-end fund",
    exchange: "NYSE",
    expenseRatio: 4.56,
    managementFee: 2.5,
    expenseNote:
      "Management fee is 2.50% of average gross assets (≈2.18% of net assets in fee table). Total annual expenses ~4.56%.",
    nav: 24.56,
    navDate: "2026-03-31",
    price: 32.9,
    priceAsOf: "Yahoo Finance",
    aum: "~$743M portfolio",
    aumUsd: 743000000,
    inception: "2024-03-26 (listed)",
    status: "listed",
    logoColor: "#1A1A2E",
    description:
      "Exchange-listed closed-end fund seeking exposure to top venture-backed private technology companies across AI, aerospace, defense, and fintech.",
    website: "https://destiny.xyz/tech100",
    holdingsAsOf: "2026-03-31",
    holdingsSource: "SEC prospectus supplement (424B3) schedule of investments",
    holdings: rollupHoldings([
      { name: "Anthropic", percentage: 18.1, sector: "Artificial Intelligence" },
      { name: "SpaceX", percentage: 9.6, sector: "Aerospace & Defense" },
      { name: "SpaceX", percentage: 2.8, sector: "Aerospace & Defense" },
      { name: "SpaceX", percentage: 2.0, sector: "Aerospace & Defense" },
      { name: "OpenAI", percentage: 1.0, sector: "Artificial Intelligence" },
      { name: "OpenAI", percentage: 4.7, sector: "Artificial Intelligence" },
      { name: "OpenEvidence", percentage: 4.6, sector: "Artificial Intelligence" },
      { name: "Shield AI", percentage: 4.2, sector: "Aerospace & Defense" },
      { name: "Chaos Industries", percentage: 2.1, sector: "Hardware" },
      { name: "Beast Industries", percentage: 2.0, sector: "Consumer" },
      { name: "Hermeus", percentage: 2.0, sector: "Aerospace & Defense" },
      { name: "Tenstorrent", percentage: 1.7, sector: "Hardware" },
      { name: "Revolut", percentage: 1.6, sector: "Fintech" },
      { name: "General Intuition", percentage: 1.5, sector: "Artificial Intelligence" },
      { name: "Databricks", percentage: 1.4, sector: "Data Infrastructure" },
      { name: "Databricks", percentage: 1.1, sector: "Data Infrastructure" },
      { name: "Skild AI", percentage: 1.4, sector: "Artificial Intelligence" },
      { name: "Monzo", percentage: 0.8, sector: "Fintech" },
      { name: "Redwood Materials", percentage: 0.7, sector: "Energy" },
      { name: "Vast", percentage: 0.7, sector: "Aerospace & Defense" },
      { name: "Astranis", percentage: 0.3, sector: "Aerospace & Defense" },
      { name: "Astranis", percentage: 0.7, sector: "Aerospace & Defense" },
      { name: "Payward (Kraken)", percentage: 0.6, sector: "Fintech" },
      { name: "Stripe", percentage: 0.4, sector: "Fintech" },
      { name: "Vercel", percentage: 0.3, sector: "Software" },
      { name: "ClassDojo", percentage: 0.3, sector: "Software" },
      { name: "Axiom Space", percentage: 0.6, sector: "Aerospace & Defense" },
      { name: "Boom Technology", percentage: 0.2, sector: "Aerospace & Defense" },
      { name: "Chime", percentage: 0.2, sector: "Fintech" },
      { name: "Supabase", percentage: 0.2, sector: "Software" },
      { name: "Cash & Equivalents", percentage: 31.4, sector: "Cash" },
    ]),
  },
  {
    id: "vcx",
    ticker: "VCX",
    name: "Fundrise Innovation Fund",
    manager: "Fundrise Advisors",
    structure: "Closed-end fund",
    exchange: "NYSE",
    expenseRatio: 2.57,
    managementFee: 1.85,
    expenseNote:
      "Management fee 1.85% of average daily net assets. FY2026 N-CSR ratio of net expenses ~2.57% (incl. interest).",
    nav: 18.97,
    navDate: "2026-03-31",
    price: 92.0,
    priceAsOf: "Yahoo Finance",
    aum: "~$679M",
    aumUsd: 679000000,
    inception: "2022-07-25 (listed 2026-03-19)",
    status: "listed",
    logoColor: "#0D7377",
    description:
      "Public venture capital fund focused on mid-to-late-stage private technology companies — especially AI, data infrastructure, and defense tech.",
    website: "https://fundrise.com/vcx",
    holdingsAsOf: "2026-02-15",
    holdingsSource: "Fundrise Innovation Fund holdings disclosure / SEC prospectus",
    holdings: [
      { name: "Anthropic", percentage: 20.7, sector: "Artificial Intelligence" },
      { name: "Databricks", percentage: 17.7, sector: "Data Infrastructure" },
      { name: "OpenAI", percentage: 9.9, sector: "Artificial Intelligence" },
      { name: "Anduril", percentage: 6.9, sector: "Aerospace & Defense" },
      { name: "Ramp", percentage: 5.1, sector: "Fintech" },
      { name: "SpaceX", percentage: 5.0, sector: "Aerospace & Defense" },
      { name: "Epic Games", percentage: 3.5, sector: "Gaming" },
      { name: "Flock Safety", percentage: 3.0, sector: "Software" },
      { name: "dbt / Fivetran", percentage: 2.8, sector: "Data Infrastructure" },
      { name: "Vanta", percentage: 1.9, sector: "Software" },
      { name: "Canva", percentage: 1.8, sector: "Software" },
      { name: "Loyal", percentage: 1.5, sector: "Healthcare" },
      { name: "ServiceTitan", percentage: 1.4, sector: "Software" },
      { name: "Inspectify", percentage: 1.1, sector: "Proptech" },
      { name: "Other holdings (<1% each)", percentage: 4.1, sector: "Software" },
      { name: "Cash & Other", percentage: 13.6, sector: "Cash" },
    ],
  },
  {
    id: "arkvx",
    ticker: "ARKVX",
    name: "ARK Venture Fund",
    manager: "ARK Investment Management",
    structure: "Closed-end interval fund",
    exchange: "Interval fund",
    expenseRatio: 2.9,
    managementFee: 2.75,
    expenseNote:
      "Net expense ratio 2.90% with fee waivers; gross 3.49%. Minimum investment $500. Quarterly liquidity up to 5% of NAV.",
    nav: 28.5,
    navDate: "2026-04 (approx.)",
    price: 28.5,
    priceAsOf: "Priced at NAV (interval fund)",
    aum: "~$711M",
    aumUsd: 711000000,
    inception: "2022-09-23",
    status: "listed",
    logoColor: "#5B21B6",
    description:
      "Actively managed interval fund investing in private and public equities tied to disruptive innovation. Not NYSE-listed; offers quarterly repurchase liquidity.",
    website: "https://www.ark-funds.com/funds/arkvx",
    holdingsAsOf: "2026-04-30",
    holdingsSource: "Morningstar / ARK Venture Fund holdings disclosure",
    holdings: [
      { name: "OpenAI", percentage: 8.77, sector: "Artificial Intelligence" },
      { name: "Figure AI", percentage: 5.8, sector: "Artificial Intelligence" },
      { name: "Ayar Labs", percentage: 2.96, sector: "Hardware" },
      { name: "Anthropic", percentage: 2.9, sector: "Artificial Intelligence" },
      { name: "SpaceX", percentage: 2.68, sector: "Aerospace & Defense" },
      { name: "Kalshi", percentage: 2.26, sector: "Fintech" },
      { name: "Neuralink", percentage: 2.19, sector: "Healthcare" },
      { name: "X-Energy", percentage: 1.91, sector: "Energy" },
      { name: "Hydra Host", percentage: 1.9, sector: "Software" },
      { name: "Other private & public holdings", percentage: 58.63, sector: "Software" },
      { name: "Cash & Money Market", percentage: 10.0, sector: "Cash" },
    ],
  },
  {
    id: "nslr",
    ticker: "NSLR",
    name: "Neostellar Capital",
    manager: "Neostellar Advisors (Magnetar JV)",
    structure: "BDC / Closed-end fund",
    exchange: "Nasdaq",
    expenseRatio: 1.75,
    managementFee: 1.75,
    expenseNote:
      "Base management fee 1.75% of gross assets after July 15, 2026 externalization. Incentive fees on income and capital gains apply only to investments made after that date. Formerly SuRo Capital (SSSS).",
    nav: 13.44,
    navDate: "2026-06-30",
    price: 10.52,
    priceAsOf: "Yahoo Finance",
    aum: "~$356M NAV",
    aumUsd: 355900000,
    inception: "2011 (listed; rebranded NSLR 2026)",
    status: "listed",
    logoColor: "#0F172A",
    description:
      "Publicly traded BDC (formerly SuRo / GSV Capital) providing exposure to venture-backed private companies. Top names include Whoop, OpenAI (via SPV), Vast Data, TensorWave, and Blink Health.",
    website: "https://neostellar.vc",
    holdingsAsOf: "2026-06-30",
    holdingsSource:
      "Q2 2026 earnings release — % of $405.9M investment portfolio at fair value",
    holdings: [
      { name: "Whoop", percentage: 37.1, sector: "Healthcare", fairValueUsd: 150800000 },
      { name: "OpenAI", percentage: 14.6, sector: "Artificial Intelligence", fairValueUsd: 59300000 },
      { name: "Vast Data", percentage: 8.4, sector: "Data Infrastructure", fairValueUsd: 34000000 },
      { name: "TensorWave", percentage: 5.0, sector: "Data Infrastructure", fairValueUsd: 20200000 },
      { name: "Blink Health", percentage: 4.2, sector: "Healthcare", fairValueUsd: 17100000 },
      { name: "ClickHouse", percentage: 2.3, sector: "Data Infrastructure", fairValueUsd: 9500000 },
      { name: "Huntress", percentage: 0.05, sector: "Software", fairValueUsd: 200000 },
      { name: "Other holdings", percentage: 28.35, sector: "Software" },
    ],
  },
  {
    id: "bot",
    ticker: "BOT",
    name: "RoboStrategy",
    manager: "FP Strategies",
    structure: "Closed-end fund",
    exchange: "Nasdaq",
    expenseRatio: 3.98,
    managementFee: 2.5,
    expenseNote:
      "2.50% management fee; estimated total annual expenses ~3.98% of net assets. Nasdaq ticker is BOT (the ROBO ETF is a separate public-stock robotics index fund).",
    nav: 11.32,
    navDate: "2026-07-31",
    price: 31.67,
    priceAsOf: "Yahoo Finance",
    aum: "~$275M NAV",
    aumUsd: 274578000,
    inception: "2026-05 (Nasdaq listing)",
    status: "listed",
    logoColor: "#111827",
    description:
      "Nasdaq-listed closed-end fund concentrated in private robotics and embodied AI — Standard Bots, Figure AI, Dyna, Apptronik, and Dexmate. Often referred to as $ROBO; trades as BOT.",
    website: "https://robostrategy.co",
    holdingsAsOf: "2026-07-31",
    holdingsSource: "SEC Form 424B3 schedule of investments (% of NAV)",
    holdings: rollupHoldings([
      { name: "Standard Bots", percentage: 31.7, sector: "Hardware", fairValueUsd: 86999970 },
      { name: "Dyna", percentage: 15.0, sector: "Hardware", fairValueUsd: 41279462 },
      { name: "Figure AI", percentage: 13.9, sector: "Hardware", fairValueUsd: 38194079 },
      { name: "Apptronik", percentage: 7.5, sector: "Hardware", fairValueUsd: 20564974 },
      { name: "Apptronik", percentage: 6.9, sector: "Hardware", fairValueUsd: 18828656 },
      { name: "Dexmate", percentage: 5.1, sector: "Hardware", fairValueUsd: 13993891 },
      { name: "Dexmate", percentage: 4.2, sector: "Hardware", fairValueUsd: 11440311 },
      { name: "Investment to be announced", percentage: 9.1, sector: "Hardware", fairValueUsd: 25000003 },
      { name: "Path Robotics", percentage: 2.2, sector: "Hardware", fairValueUsd: 5999996 },
      { name: "Prometheus Industries", percentage: 1.3, sector: "Artificial Intelligence", fairValueUsd: 3500000 },
      { name: "Eccentric Machines", percentage: 1.1, sector: "Hardware", fairValueUsd: 3000000 },
      { name: "REK", percentage: 0.9, sector: "Hardware", fairValueUsd: 2500000 },
      { name: "GMI Computing", percentage: 0.8, sector: "Data Infrastructure", fairValueUsd: 2206000 },
      { name: "Cyan Robotics", percentage: 0.5, sector: "Hardware", fairValueUsd: 1500000 },
      { name: "Nox Metals", percentage: 0.3, sector: "Hardware", fairValueUsd: 750000 },
      { name: "Endiatx", percentage: 0.2, sector: "Healthcare", fairValueUsd: 499998 },
      { name: "Allonic", percentage: 0.1, sector: "Hardware", fairValueUsd: 291500 },
      { name: "Purple Rhombus", percentage: 0.1, sector: "Aerospace & Defense", fairValueUsd: 250000 },
    ]),
  },
  {
    id: "pwrl",
    ticker: "PWRL",
    name: "Powerlaw Corp.",
    manager: "Powerlaw Fund Adviser (Akkadian)",
    structure: "Closed-end fund",
    exchange: "Nasdaq",
    expenseRatio: 2.5,
    managementFee: 2.5,
    expenseNote:
      "2.50% annual management fee. Concentrated late-stage private tech via venture secondaries.",
    nav: 14.69,
    navDate: "2026-07-31",
    price: 11.85,
    priceAsOf: "Yahoo Finance",
    aum: "~$634M NAV",
    aumUsd: 634000000,
    inception: "2026-05-27 (Nasdaq listing)",
    status: "listed",
    logoColor: "#1E3A5F",
    description:
      "Nasdaq-listed closed-end fund of late-stage private technology companies — SpaceX, OpenAI, Kalshi, Kraken, Stripe, Databricks, and others — built from Akkadian Ventures’ secondary-market network.",
    website: "https://pwrl.com",
    holdingsAsOf: "2026-06-30",
    holdingsSource: "Powerlaw fund page / quarterly portfolio disclosure (% of NAV)",
    holdings: [
      { name: "SpaceX", percentage: 27.04, sector: "Aerospace & Defense" },
      { name: "OpenAI", percentage: 6.69, sector: "Artificial Intelligence" },
      { name: "Kalshi", percentage: 5.4, sector: "Fintech" },
      { name: "Kraken", percentage: 5.3, sector: "Fintech" },
      { name: "Colossal Biosciences", percentage: 4.77, sector: "Healthcare" },
      { name: "Deel", percentage: 4.28, sector: "Software" },
      { name: "Vast Data", percentage: 3.62, sector: "Data Infrastructure" },
      { name: "Stripe", percentage: 3.61, sector: "Fintech" },
      { name: "Shield AI", percentage: 3.58, sector: "Aerospace & Defense" },
      { name: "Databricks", percentage: 2.97, sector: "Data Infrastructure" },
      { name: "Tether", percentage: 2.85, sector: "Fintech" },
      { name: "Mercor", percentage: 2.85, sector: "Artificial Intelligence" },
      { name: "Confidential company", percentage: 2.24, sector: "Software" },
      { name: "Saronic", percentage: 1.15, sector: "Aerospace & Defense" },
      { name: "Perplexity", percentage: 1.14, sector: "Artificial Intelligence" },
      { name: "Canva", percentage: 0.94, sector: "Software" },
      { name: "Rippling", percentage: 0.71, sector: "Software" },
      { name: "Figma", percentage: 0.17, sector: "Software" },
      { name: "Waymo", percentage: 0.05, sector: "Hardware" },
      { name: "Other net assets", percentage: 20.64, sector: "Cash" },
    ],
  },
];

export function getFundByTicker(ticker: string): Fund | undefined {
  return funds.find((f) => f.ticker.toLowerCase() === ticker.toLowerCase());
}

export function sectorsForFund(fund: Fund): SectorWeight[] {
  const map = new Map<string, number>();
  for (const h of fund.holdings) {
    map.set(h.sector, (map.get(h.sector) ?? 0) + h.percentage);
  }
  return [...map.entries()]
    .map(([name, percentage]) => ({
      name,
      percentage: Number(percentage.toFixed(2)),
    }))
    .sort((a, b) => b.percentage - a.percentage);
}

/** Equal-weight average of sector exposures across exchange-listed PE/VC wrappers. */
export function aggregateSectorExposure(sourceFunds: Fund[] = funds): SectorWeight[] {
  const listed = sourceFunds.filter((f) => f.status === "listed");
  const totals = new Map<string, number>();

  for (const fund of listed) {
    for (const s of sectorsForFund(fund)) {
      totals.set(s.name, (totals.get(s.name) ?? 0) + s.percentage);
    }
  }

  const n = listed.length || 1;
  return [...totals.entries()]
    .map(([name, sum]) => ({
      name,
      percentage: Number((sum / n).toFixed(2)),
    }))
    .sort((a, b) => b.percentage - a.percentage);
}


export type FundHoldingExposure = {
  fundId: string;
  ticker: string;
  fundName: string;
  percentage: number;
  valueUsd: number;
  valueIsExact: boolean;
};

/** Find every fund sleeve that holds this company (by name or aliases). */
export function getCompanyFundExposures(
  companyName: string,
  aliases: string[] = [],
): FundHoldingExposure[] {
  const names = new Set(
    [companyName, ...aliases].map((n) => n.toLowerCase()),
  );
  const out: FundHoldingExposure[] = [];

  for (const fund of funds) {
    for (const h of fund.holdings) {
      if (!names.has(h.name.toLowerCase())) continue;
      const exact = h.fairValueUsd != null;
      const valueUsd = exact
        ? h.fairValueUsd!
        : (fund.aumUsd * h.percentage) / 100;
      out.push({
        fundId: fund.id,
        ticker: fund.ticker,
        fundName: fund.name,
        percentage: h.percentage,
        valueUsd,
        valueIsExact: exact,
      });
    }
  }

  return out.sort((a, b) => b.valueUsd - a.valueUsd);
}

export function formatHoldingValue(n: number): string {
  if (n >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${Math.round(n).toLocaleString("en-US")}`;
}

export function premiumToNav(price: number, nav: number): number | null {
  if (!nav || nav <= 0) return null;
  return Number((((price - nav) / nav) * 100).toFixed(1));
}

export const SECTOR_COLORS: Record<string, string> = {
  "Artificial Intelligence": "#3DD68C",
  "Data Infrastructure": "#5B8DEF",
  Fintech: "#E8A06A",
  "Aerospace & Defense": "#94A3B8",
  Software: "#34D399",
  Healthcare: "#F472B6",
  Gaming: "#A78BFA",
  Consumer: "#FB923C",
  Hardware: "#A8A29E",
  Energy: "#FBBF24",
  Proptech: "#22D3EE",
  Cash: "#64748B",
};

export function colorForSector(sector: string, index = 0): string {
  if (SECTOR_COLORS[sector]) return SECTOR_COLORS[sector];
  const fallback = [
    "#3DD68C",
    "#5B8DEF",
    "#E8A06A",
    "#94A3B8",
    "#34D399",
    "#F472B6",
    "#A78BFA",
    "#FB923C",
  ];
  return fallback[index % fallback.length];
}
