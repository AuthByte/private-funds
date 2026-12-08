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
      { name: "Oura", percentage: 3.37, sector: "Healthcare", fairValueUsd: 26829376 },
      { name: "Boom Supersonic", percentage: 3.18, sector: "Aerospace & Defense", fairValueUsd: 25290527 },
      { name: "Crusoe", percentage: 3.14, sector: "Data Infrastructure", fairValueUsd: 25000433 },
      { name: "Canva", percentage: 3.14, sector: "Software", fairValueUsd: 24999928 },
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
      "SEC Form 10-Q schedule of investments (filed 2026-11-12). Weights are fair value divided by net assets and sum above 100% because liabilities sit outside the schedule.",
    holdings: [
      { name: "Tasklet", percentage: 0.48, sector: "Software", fairValueUsd: 1000000 },
      { name: "Dipole Labs", percentage: 0.29, sector: "Software", fairValueUsd: 600000 },
      { name: "Offworld Technologies Pte", percentage: 0.17, sector: "Consumer", fairValueUsd: 350000 },
      { name: "Bloomy Learning", percentage: 0.17, sector: "Consumer", fairValueUsd: 350000 },
      { name: "Agentcard", percentage: 0.17, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Audun", percentage: 0.17, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Financial Datasets", percentage: 0.17, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Luca IQ", percentage: 0.17, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Rapidfolio", percentage: 0.17, sector: "Fintech", fairValueUsd: 350000 },
      { name: "tash cards", percentage: 0.17, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Trade Hobby", percentage: 0.17, sector: "Fintech", fairValueUsd: 350000 },
      { name: "Allia Health", percentage: 0.17, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "Avoca Systems Inc", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Omnition Technologies", percentage: 0.17, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "Prescience", percentage: 0.17, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "Radley AI, Inc", percentage: 0.17, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "RonanRX", percentage: 0.17, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "6thSense AI", percentage: 0.17, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Aerogen Systems", percentage: 0.17, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Applied Electrodynamics", percentage: 0.17, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Cosmic Robotics", percentage: 0.17, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Edgerun Industries", percentage: 0.17, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Impact Drones", percentage: 0.17, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Isengard Industries", percentage: 0.17, sector: "Hardware", fairValueUsd: 350000 },
      { name: "SubVysion", percentage: 0.17, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Agency Tool Company", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Coasty Systems", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Codag", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Context Dev", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "EnactLabs", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Flow Intel Platform", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Fractal Machine Research", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Frontier Computing", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "General Context Labs", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Gud Labs", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "OpenRelay", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Robocurve", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Standard Machines", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Truffle Technologies", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Waddle Laboratories", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Whitespace AI", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Mass Energy Company", percentage: 0.17, sector: "Energy", fairValueUsd: 350000 },
      { name: "Molagri", percentage: 0.17, sector: "Hardware", fairValueUsd: 350000 },
      { name: "Adialante", percentage: 0.17, sector: "Healthcare", fairValueUsd: 350000 },
      { name: "DeepReach Inc", percentage: 0.17, sector: "Software", fairValueUsd: 350000 },
      { name: "Limrun", percentage: 0.16, sector: "Software", fairValueUsd: 335004 },
      { name: "Didit Identity", percentage: 0.14, sector: "Software", fairValueUsd: 294786 },
      { name: "LegalOS", percentage: 0.13, sector: "Software", fairValueUsd: 270327 },
      { name: "InstaAgent", percentage: 0.13, sector: "Software", fairValueUsd: 267416 },
      { name: "AgentPhone", percentage: 0.13, sector: "Software", fairValueUsd: 267070 },
      { name: "Vela", percentage: 0.13, sector: "Software", fairValueUsd: 263915 },
      { name: "Juno", percentage: 0.12, sector: "Software", fairValueUsd: 260148 },
      { name: "Amboras", percentage: 0.12, sector: "Software", fairValueUsd: 258360 },
      { name: "Voygr Tech", percentage: 0.12, sector: "Software", fairValueUsd: 256602 },
      { name: "Jinba", percentage: 0.12, sector: "Software", fairValueUsd: 254591 },
      { name: "Opalite Health", percentage: 0.12, sector: "Healthcare", fairValueUsd: 252808 },
      { name: "Qomplement", percentage: 0.12, sector: "Software", fairValueUsd: 252074 },
      { name: "Autumn AI", percentage: 0.12, sector: "Software", fairValueUsd: 251784 },
      { name: "Minicor", percentage: 0.12, sector: "Software", fairValueUsd: 251696 },
      { name: "Arga Labs", percentage: 0.12, sector: "Software", fairValueUsd: 251194 },
      { name: "Callab AI", percentage: 0.12, sector: "Artificial Intelligence", fairValueUsd: 251109 },
      { name: "Andco", percentage: 0.12, sector: "Software", fairValueUsd: 250795 },
      { name: "Silmaril Security", percentage: 0.12, sector: "Software", fairValueUsd: 250693 },
      { name: "Prana AI", percentage: 0.12, sector: "Healthcare", fairValueUsd: 250640 },
      { name: "Arzana", percentage: 0.12, sector: "Software", fairValueUsd: 250575 },
      { name: "Maywood AI", percentage: 0.12, sector: "Software", fairValueUsd: 250540 },
      { name: "Replicas Group", percentage: 0.12, sector: "Software", fairValueUsd: 250497 },
      { name: "YouArt", percentage: 0.12, sector: "Consumer", fairValueUsd: 250488 },
      { name: "Cumulus Compute Labs", percentage: 0.12, sector: "Software", fairValueUsd: 250466 },
      { name: "Samora AI", percentage: 0.12, sector: "Software", fairValueUsd: 250466 },
      { name: "Ruma", percentage: 0.12, sector: "Healthcare", fairValueUsd: 250358 },
      { name: "Agentic Fabriq", percentage: 0.12, sector: "Software", fairValueUsd: 250303 },
      { name: "Oxus AI", percentage: 0.12, sector: "Software", fairValueUsd: 250189 },
      { name: "CatchBack Cards", percentage: 0.12, sector: "Consumer", fairValueUsd: 250181 },
      { name: "Lumius Imaging", percentage: 0.12, sector: "Healthcare", fairValueUsd: 250147 },
      { name: "Complir", percentage: 0.12, sector: "Software", fairValueUsd: 250142 },
      { name: "Corvera", percentage: 0.12, sector: "Software", fairValueUsd: 250099 },
      { name: "Veriad", percentage: 0.12, sector: "Software", fairValueUsd: 250080 },
      { name: "Interfaze", percentage: 0.12, sector: "Software", fairValueUsd: 250058 },
      { name: "Robby", percentage: 0.12, sector: "Software", fairValueUsd: 250039 },
      { name: "Keyframe Labs", percentage: 0.12, sector: "Software", fairValueUsd: 250034 },
      { name: "Synthetic Sciences", percentage: 0.12, sector: "Software", fairValueUsd: 250019 },
      { name: "Panta Insurance", percentage: 0.12, sector: "Fintech", fairValueUsd: 250009 },
      { name: "AxionOrbital Space", percentage: 0.12, sector: "Hardware", fairValueUsd: 250001 },
      { name: "Anoria", percentage: 0.12, sector: "Consumer", fairValueUsd: 250000 },
      { name: "Voxel Energy", percentage: 0.12, sector: "Energy", fairValueUsd: 250000 },
      { name: "KelAI Tech", percentage: 0.12, sector: "Fintech", fairValueUsd: 250000 },
      { name: "Klaimee Labs", percentage: 0.12, sector: "Fintech", fairValueUsd: 250000 },
      { name: "Maven", percentage: 0.12, sector: "Fintech", fairValueUsd: 250000 },
      { name: "SpotPay", percentage: 0.12, sector: "Fintech", fairValueUsd: 250000 },
      { name: "Unifold", percentage: 0.12, sector: "Fintech", fairValueUsd: 250000 },
      { name: "CellType", percentage: 0.12, sector: "Healthcare", fairValueUsd: 250000 },
      { name: "Apollo Atomics", percentage: 0.12, sector: "Hardware", fairValueUsd: 250000 },
      { name: "Aseon Labs", percentage: 0.12, sector: "Hardware", fairValueUsd: 250000 },
      { name: "Eden Robotics", percentage: 0.12, sector: "Hardware", fairValueUsd: 250000 },
      { name: "Ornadyne", percentage: 0.12, sector: "Hardware", fairValueUsd: 250000 },
      { name: "Tenet Industries", percentage: 0.12, sector: "Hardware", fairValueUsd: 250000 },
      { name: "The General Aviation Company", percentage: 0.12, sector: "Aerospace & Defense", fairValueUsd: 250000 },
      { name: "Asimov Robotics", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "BioStack Platforms", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Caretta", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Crosslayer Labs", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Crow", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Pollen", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Milliray", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Expanse Compute", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Discovered Materials", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "MirageDoodle", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Plena", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Praxis Services Inc", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "ReasonBlocks", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Rudus", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "primitive", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Shotwell", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Smol Machines", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Talking Computers", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Surtr Defense Systems", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Terminal Use", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Visibl Semiconductors", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "/dev/fast", percentage: 0.12, sector: "Software", fairValueUsd: 250000 },
      { name: "Rex AI", percentage: 0.05, sector: "Fintech", fairValueUsd: 100000 },
      { name: "Floracene", percentage: 0.05, sector: "Healthcare", fairValueUsd: 100000 },
      { name: "Luel", percentage: 0.05, sector: "Software", fairValueUsd: 100000 },
      { name: "Cash & Equivalents", percentage: 85.64, sector: "Cash", fairValueUsd: 180213058 },
    ],
  },
  {
    id: "dxyz",
    ticker: "DXYZ",
    name: "Destiny Tech100",
    manager: "DX Advisors",
    structure: "Closed-end fund",
    exchange: "NYSE",
    expenseRatio: 4.53,
    managementFee: 2.5,
    expenseNote:
      "Management fee 2.50% of average gross assets. SEC expense ratio 4.53% of average net assets for the year ended 2025-12-31.",
    nav: 38.32,
    navDate: "2026-09-30",
    price: 38.32,
    priceAsOf: "Yahoo Finance",
    aum: "~$1.83B",
    aumUsd: 1826366694,
    inception: "2024-03-26 (listed)",
    status: "listed",
    logoColor: "#1A1A2E",
    description:
      "Exchange-listed closed-end fund seeking exposure to top venture-backed private technology companies across AI, aerospace, defense, and fintech.",
    website: "https://destinytech100.com/",
    holdingsAsOf: "2026-09-30",
    holdingsSource:
      "Destiny Tech100 holdings disclosure as of 2026-09-30 (% of portfolio, including cash)",
    holdings: [
      { name: "Anthropic", percentage: 20.9, sector: "Artificial Intelligence" },
      { name: "OpenAI", percentage: 12.9, sector: "Artificial Intelligence" },
      { name: "SpaceX", percentage: 8.3, sector: "Aerospace & Defense" },
      { name: "OpenEvidence", percentage: 1.9, sector: "Artificial Intelligence" },
      { name: "Shield AI", percentage: 1.7, sector: "Aerospace & Defense" },
      { name: "General Intuition", percentage: 1.4, sector: "Artificial Intelligence" },
      { name: "Databricks", percentage: 1.3, sector: "Data Infrastructure" },
      { name: "Erebor Bank", percentage: 1.1, sector: "Fintech" },
      { name: "Tenstorrent", percentage: 1.0, sector: "Hardware" },
      { name: "Revolut", percentage: 0.9, sector: "Fintech" },
      { name: "Chaos Industries", percentage: 0.9, sector: "Aerospace & Defense" },
      { name: "Fluidstack", percentage: 0.8, sector: "Artificial Intelligence" },
      { name: "Hermeus", percentage: 0.8, sector: "Aerospace & Defense" },
      { name: "Beast Industries", percentage: 0.8, sector: "Consumer" },
      { name: "Mercury", percentage: 0.8, sector: "Fintech" },
      { name: "Skild AI", percentage: 0.6, sector: "Artificial Intelligence" },
      { name: "EnduroSat", percentage: 0.5, sector: "Aerospace & Defense" },
      { name: "Synchron", percentage: 0.4, sector: "Healthcare" },
      { name: "Astranis", percentage: 0.4, sector: "Aerospace & Defense" },
      { name: "Monzo", percentage: 0.4, sector: "Fintech" },
      { name: "Boom Supersonic", percentage: 0.3, sector: "Aerospace & Defense" },
      { name: "Vast", percentage: 0.3, sector: "Aerospace & Defense" },
      { name: "Kraken", percentage: 0.2, sector: "Fintech" },
      { name: "Redwood Materials", percentage: 0.2, sector: "Energy" },
      { name: "Axiom Space", percentage: 0.2, sector: "Aerospace & Defense" },
      { name: "Stripe", percentage: 0.2, sector: "Fintech" },
      { name: "Vercel", percentage: 0.2, sector: "Software" },
      { name: "Supabase", percentage: 0.2, sector: "Software" },
      { name: "Other holdings (<0.2% each)", percentage: 0.7, sector: "Software" },
      { name: "Cash & Equivalents", percentage: 39.7, sector: "Cash" },
    ],
  },
  {
    id: "vcx",
    ticker: "VCX",
    name: "Fundrise Innovation Fund",
    manager: "Fundrise Advisors",
    structure: "Closed-end fund",
    exchange: "NYSE",
    expenseRatio: 2.95,
    managementFee: 1.85,
    expenseNote:
      "Management fee 1.85% of average daily net assets. Six months ended 2026-09-30: net expense ratio ~2.95% excluding interest, ~3.26% including interest.",
    nav: 22.33,
    navDate: "2026-09-30",
    price: 22.33,
    priceAsOf: "Yahoo Finance",
    aum: "~$809M",
    aumUsd: 809499000,
    inception: "2022-07-25 (listed 2026-03-19)",
    status: "listed",
    logoColor: "#0D7377",
    description:
      "Public venture capital fund focused on mid-to-late-stage private technology companies — especially AI, data infrastructure, and defense tech.",
    website: "https://fundrise.com/vcx",
    holdingsAsOf: "2026-09-30",
    holdingsSource:
      "SEC Form N-CSRS economic exposure (% of NAV). Gross investments were 115.7% of NAV because of reverse repos; treasuries, credit, and liabilities are netted into one residual line so weights sum to 100.",
    holdings: [
      { name: "Anthropic", percentage: 21.4, sector: "Artificial Intelligence" },
      { name: "Databricks", percentage: 15.7, sector: "Data Infrastructure" },
      { name: "OpenAI", percentage: 8.8, sector: "Artificial Intelligence" },
      { name: "Ramp", percentage: 4.6, sector: "Fintech" },
      { name: "Anduril", percentage: 3.4, sector: "Aerospace & Defense" },
      { name: "Flock Safety", percentage: 3.0, sector: "Software" },
      { name: "SpaceX", percentage: 2.8, sector: "Aerospace & Defense" },
      { name: "Fluidstack", percentage: 2.4, sector: "Artificial Intelligence" },
      { name: "Epic Games", percentage: 2.4, sector: "Gaming" },
      { name: "Fivetran", percentage: 1.9, sector: "Data Infrastructure" },
      { name: "Prometheus", percentage: 1.9, sector: "Software" },
      { name: "Vanta", percentage: 1.3, sector: "Software" },
      { name: "Nscale", percentage: 1.2, sector: "Hardware" },
      { name: "Crusoe", percentage: 1.2, sector: "Energy" },
      { name: "Span", percentage: 1.2, sector: "Energy" },
      { name: "Figure AI", percentage: 1.2, sector: "Hardware" },
      { name: "Loyal", percentage: 1.2, sector: "Healthcare" },
      { name: "Canva", percentage: 1.2, sector: "Software" },
      { name: "Polymarket", percentage: 1.1, sector: "Fintech" },
      { name: "Erebor Bank", percentage: 1.1, sector: "Fintech" },
      { name: "Other holdings (<1% each)", percentage: 3.4, sector: "Software" },
      { name: "Cash & other net assets", percentage: 17.6, sector: "Cash" },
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
      "Net expense ratio 2.90% after waivers; gross 3.45%. Management fee 2.75%. Quarterly repurchase offers up to 5% of NAV.",
    nav: 54.78,
    navDate: "2026-07-31",
    price: 54.78,
    priceAsOf: "Priced at NAV (interval fund)",
    aum: "~$1.18B",
    aumUsd: 1184921592,
    inception: "2022-09-23",
    status: "listed",
    logoColor: "#5B21B6",
    description:
      "Actively managed interval fund investing in private and public equities tied to disruptive innovation. Not NYSE-listed; offers quarterly repurchase liquidity.",
    website: "https://www.ark-funds.com/funds/arkvx",
    holdingsAsOf: "2026-07-31",
    holdingsSource:
      "SEC Form N-PORT-P for the period ended 2026-07-31 (% of net assets). Lines under 1% are grouped.",
    holdings: [
      { name: "SpaceX", percentage: 8.45, sector: "Aerospace & Defense" },
      { name: "OpenAI", percentage: 6.0, sector: "Artificial Intelligence" },
      { name: "Stripe", percentage: 4.51, sector: "Fintech" },
      { name: "Anthropic", percentage: 4.19, sector: "Artificial Intelligence" },
      { name: "Tenstorrent", percentage: 3.57, sector: "Hardware" },
      { name: "Ayar Labs", percentage: 3.07, sector: "Hardware" },
      { name: "Kalshi", percentage: 2.77, sector: "Fintech" },
      { name: "Figure AI", percentage: 2.55, sector: "Hardware" },
      { name: "Wayve", percentage: 2.53, sector: "Hardware" },
      { name: "Replit", percentage: 2.52, sector: "Software" },
      { name: "Crusoe", percentage: 2.27, sector: "Energy" },
      { name: "Databricks", percentage: 2.23, sector: "Data Infrastructure" },
      { name: "K2 Space", percentage: 2.09, sector: "Aerospace & Defense" },
      { name: "Freenome", percentage: 1.9, sector: "Healthcare" },
      { name: "Boom Supersonic", percentage: 1.89, sector: "Aerospace & Defense" },
      { name: "Shield AI", percentage: 1.87, sector: "Aerospace & Defense" },
      { name: "Cellares", percentage: 1.77, sector: "Healthcare" },
      { name: "Zipline", percentage: 1.74, sector: "Aerospace & Defense" },
      { name: "Wonder", percentage: 1.69, sector: "Consumer" },
      { name: "Neuralink", percentage: 1.54, sector: "Healthcare" },
      { name: "Lila Sciences", percentage: 1.5, sector: "Healthcare" },
      { name: "Hydra Host", percentage: 1.48, sector: "Software" },
      { name: "Lambda", percentage: 1.47, sector: "Hardware" },
      { name: "Alamar Biosciences", percentage: 1.43, sector: "Healthcare" },
      { name: "Manna", percentage: 1.27, sector: "Aerospace & Defense" },
      { name: "Alphabet", percentage: 1.24, sector: "Software" },
      { name: "Tempus AI", percentage: 1.21, sector: "Healthcare" },
      { name: "Epic Games", percentage: 1.14, sector: "Gaming" },
      { name: "Absci", percentage: 1.07, sector: "Healthcare" },
      { name: "Iambic Therapeutics", percentage: 1.06, sector: "Healthcare" },
      { name: "CRISPR Therapeutics", percentage: 1.01, sector: "Healthcare" },
      { name: "Other private & public holdings", percentage: 24.05, sector: "Software" },
      { name: "Cash & Money Market", percentage: 2.92, sector: "Cash" },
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
      "Base management fee 1.75% of gross assets. Incentive fees apply only to investments made after the July 15, 2026 externalization to the Magnetar joint venture. Formerly SuRo Capital (SSSS).",
    nav: 12.64,
    navDate: "2026-09-30",
    price: 10.52,
    priceAsOf: "Yahoo Finance",
    aum: "~$335M NAV",
    aumUsd: 334698480,
    inception: "2011 (listed; rebranded NSLR 2026)",
    status: "listed",
    logoColor: "#0F172A",
    description:
      "Publicly traded BDC (formerly SuRo / GSV Capital) providing exposure to venture-backed companies. The book is still led by Whoop, with OpenAI, Vast Data, TensorWave, and a longer list of growth names.",
    website: "https://neostellar.vc",
    holdingsAsOf: "2026-09-30",
    holdingsSource:
      "Q3 2026 Form 10-Q — % of the $377.2M investment portfolio at fair value. Cash was $40.9M and is outside this portfolio mix. Notes payable mean investments exceed NAV.",
    holdings: [
      { name: "Whoop", percentage: 38.0, sector: "Consumer", fairValueUsd: 143300000 },
      { name: "OpenAI", percentage: 15.8, sector: "Artificial Intelligence", fairValueUsd: 59400000 },
      { name: "Vast Data", percentage: 9.0, sector: "Data Infrastructure", fairValueUsd: 34000000 },
      { name: "TensorWave", percentage: 5.4, sector: "Hardware", fairValueUsd: 20400000 },
      { name: "Blink Health", percentage: 3.5, sector: "Healthcare", fairValueUsd: 13100000 },
      { name: "Canva", percentage: 3.5, sector: "Software", fairValueUsd: 13100000 },
      { name: "CoreWeave", percentage: 3.3, sector: "Data Infrastructure", fairValueUsd: 12300000 },
      { name: "Locus Robotics", percentage: 3.3, sector: "Hardware", fairValueUsd: 12500000 },
      { name: "Liquid Death", percentage: 2.7, sector: "Consumer", fairValueUsd: 10200000 },
      { name: "ClickHouse", percentage: 2.5, sector: "Data Infrastructure", fairValueUsd: 9500000 },
      { name: "Hearth", percentage: 2.1, sector: "Proptech", fairValueUsd: 8100000 },
      { name: "StormWind", percentage: 2.0, sector: "Software", fairValueUsd: 7500000 },
      { name: "Plaid", percentage: 1.8, sector: "Fintech", fairValueUsd: 6900000 },
      { name: "FourKites", percentage: 1.4, sector: "Software", fairValueUsd: 5400000 },
      { name: "EDGE Markets", percentage: 0.8, sector: "Gaming", fairValueUsd: 3200000 },
      { name: "PayJoy", percentage: 0.8, sector: "Fintech", fairValueUsd: 3000000 },
      { name: "Lime", percentage: 0.8, sector: "Consumer", fairValueUsd: 2900000 },
      { name: "Prophet Exchange", percentage: 0.8, sector: "Consumer", fairValueUsd: 2800000 },
      { name: "True Global Ventures (fund)", percentage: 0.8, sector: "Software", fairValueUsd: 2900000 },
      { name: "Xpoint", percentage: 0.6, sector: "Software", fairValueUsd: 2400000 },
      { name: "Second Avenue", percentage: 0.4, sector: "Proptech", fairValueUsd: 1500000 },
      { name: "Varo Money", percentage: 0.3, sector: "Fintech", fairValueUsd: 1100000 },
      { name: "GrabAGun", percentage: 0.3, sector: "Consumer", fairValueUsd: 1000000 },
      { name: "Skillsoft", percentage: 0.1, sector: "Software", fairValueUsd: 300000 },
      { name: "Huntress", percentage: 0.06, sector: "Software", fairValueUsd: 230000 },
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
    nav: 14.97,
    navDate: "2026-11-30",
    price: 31.67,
    priceAsOf: "Yahoo Finance",
    aum: "~$367M NAV",
    aumUsd: 366585908,
    inception: "2026-05 (Nasdaq listing)",
    status: "listed",
    logoColor: "#111827",
    description:
      "Nasdaq-listed closed-end fund concentrated in private robotics and embodied AI — Standard Bots, Figure AI, Dyna, Apptronik, Maven Robotics, and Dexmate. Often referred to as $ROBO; trades as BOT.",
    website: "https://robostrategy.co",
    holdingsAsOf: "2026-10-31",
    holdingsSource:
      "SEC Form 424B3 supplement dated 2026-11-16, schedule as of 2026-10-31 (% of NAV). NAV per share was updated to $14.97 as of 2026-11-30 without a new holdings table. Prometheus was sold by 2026-11-13.",
    holdings: rollupHoldings([
      { name: "Standard Bots", percentage: 30.1, sector: "Hardware", fairValueUsd: 86999974 },
      { name: "Dyna", percentage: 14.3, sector: "Hardware", fairValueUsd: 41279462 },
      { name: "Figure AI", percentage: 13.2, sector: "Artificial Intelligence", fairValueUsd: 38194079 },
      { name: "Apptronik", percentage: 7.1, sector: "Hardware", fairValueUsd: 20520000 },
      { name: "Apptronik", percentage: 6.5, sector: "Hardware", fairValueUsd: 18870889 },
      { name: "Maven Robotics", percentage: 8.7, sector: "Hardware", fairValueUsd: 25000003 },
      { name: "Dexmate", percentage: 4.8, sector: "Hardware", fairValueUsd: 13870000 },
      { name: "Dexmate", percentage: 4.0, sector: "Hardware", fairValueUsd: 11564202 },
      { name: "Path Robotics", percentage: 6.4, sector: "Hardware", fairValueUsd: 18598439 },
      { name: "Prometheus Industries", percentage: 1.2, sector: "Hardware", fairValueUsd: 3500000 },
      { name: "Eccentric Machines", percentage: 1.0, sector: "Hardware", fairValueUsd: 3000000 },
      { name: "REK", percentage: 0.9, sector: "Consumer", fairValueUsd: 2500000 },
      { name: "GMI Computing", percentage: 0.8, sector: "Data Infrastructure", fairValueUsd: 2393351 },
      { name: "Cyan Robotics", percentage: 0.5, sector: "Hardware", fairValueUsd: 1500000 },
      { name: "Nox Metals", percentage: 0.3, sector: "Hardware", fairValueUsd: 750000 },
      { name: "Purple Rhombus", percentage: 0.2, sector: "Aerospace & Defense", fairValueUsd: 693150 },
      { name: "Modal Motors", percentage: 0.2, sector: "Hardware", fairValueUsd: 500000 },
      { name: "Endiatx", percentage: 0.2, sector: "Healthcare", fairValueUsd: 499998 },
      { name: "Allonic", percentage: 0.1, sector: "Hardware", fairValueUsd: 291500 },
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
    nav: 17.35,
    navDate: "2026-10-31",
    price: 11.85,
    priceAsOf: "Yahoo Finance",
    aum: "~$738M NAV",
    aumUsd: 738000000,
    inception: "2026-05-27 (Nasdaq listing)",
    status: "listed",
    logoColor: "#1E3A5F",
    description:
      "Nasdaq-listed closed-end fund of late-stage private technology companies — SpaceX, OpenAI, Kalshi, Kraken, Mercor, and others — built from Akkadian Ventures’ secondary-market network.",
    website: "https://pwrl.com",
    holdingsAsOf: "2026-09-30",
    holdingsSource:
      "Powerlaw preliminary portfolio schedule as of 2026-09-30 (% of NAV). NAV per share of $17.35 is as of 2026-10-31.",
    holdings: [
      { name: "SpaceX", percentage: 20.46, sector: "Aerospace & Defense", fairValueUsd: 146982167 },
      { name: "OpenAI", percentage: 14.07, sector: "Artificial Intelligence", fairValueUsd: 101084544 },
      { name: "Kalshi", percentage: 9.27, sector: "Fintech", fairValueUsd: 66621905 },
      { name: "Colossal Biosciences", percentage: 5.58, sector: "Healthcare", fairValueUsd: 40068647 },
      { name: "Kraken", percentage: 5.17, sector: "Fintech", fairValueUsd: 37174413 },
      { name: "Mercor", percentage: 4.97, sector: "Artificial Intelligence", fairValueUsd: 35681434 },
      { name: "Atoms", percentage: 4.65, sector: "Consumer", fairValueUsd: 33414404 },
      { name: "Deel", percentage: 4.18, sector: "Software", fairValueUsd: 30002769 },
      { name: "Databricks", percentage: 3.85, sector: "Data Infrastructure", fairValueUsd: 27662505 },
      { name: "Stripe", percentage: 3.52, sector: "Fintech", fairValueUsd: 25316550 },
      { name: "Shield AI", percentage: 3.49, sector: "Aerospace & Defense", fairValueUsd: 25070000 },
      { name: "Vast Data", percentage: 3.49, sector: "Data Infrastructure", fairValueUsd: 25051921 },
      { name: "Tether", percentage: 2.79, sector: "Fintech", fairValueUsd: 20041341 },
      { name: "Stoke Space", percentage: 2.77, sector: "Aerospace & Defense", fairValueUsd: 19900000 },
      { name: "Canva", percentage: 1.57, sector: "Software", fairValueUsd: 11266883 },
      { name: "Perplexity", percentage: 1.11, sector: "Artificial Intelligence", fairValueUsd: 8000201 },
      { name: "Saronic", percentage: 1.09, sector: "Aerospace & Defense", fairValueUsd: 7840798 },
      { name: "Rippling", percentage: 0.69, sector: "Software", fairValueUsd: 4950178 },
      { name: "Waymo", percentage: 0.05, sector: "Hardware", fairValueUsd: 360000 },
      { name: "Other net assets", percentage: 7.23, sector: "Cash" },
    ],
  },
  {
    id: "ivai",
    ticker: "IVAI",
    name: "Ives Ultra AI Opportunities",
    manager: "Ives Ultra Capital Management",
    structure: "Closed-end fund",
    exchange: "NYSE",
    expenseRatio: 3.1,
    managementFee: 2.0,
    expenseNote:
      "Management fee 2.00% of average gross assets. Estimated total annual expenses 3.10% of net assets. Fees accrued during the search period are deferred until the mandatory tender offer. IPO sales load was 7%.",
    nav: 10.11,
    navDate: "2026-11-30",
    price: 10.08,
    priceAsOf: "Yahoo Finance",
    aum: "~$202M",
    aumUsd: 202200000,
    inception: "2026-09-30 (NYSE listing)",
    status: "listed",
    logoColor: "#10241C",
    description:
      "NYSE-listed closed-end fund that intends to buy minority stakes in late-stage private AI companies. IPO proceeds sit in a trust during a search period of up to 12 months, with a mandatory tender at redemption value before the portfolio is deployed. No operating-company positions were on the books as of the latest SEC report.",
    website: "https://ivai.com/",
    holdingsAsOf: "2026-09-30",
    holdingsSource:
      "Form N-CSRS as of 2026-09-30 (no portfolio investments). The $10.11 figure is the fund’s published redemption value as of 2026-11-30 (trust assets per unrestricted share), not the $0.02 seed NAV in the pre-close shareholder report. Illustrative target names on the website are not holdings.",
    holdings: [
      { name: "Cash & Equivalents", percentage: 100, sector: "Cash" },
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
