import type { Fund } from "@/data/funds";
import { premiumToNav } from "@/data/funds";
import { FundLogo } from "./FundLogo";
import { SectorPieChart } from "./SectorPieChart";
import { sectorsForFund } from "@/data/funds";

type Props = {
  fund: Fund;
  onClose: () => void;
};

function formatMoney(n: number) {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function FundDetail({ fund, onClose }: Props) {
  const premium = premiumToNav(fund.price, fund.nav);
  const sectors = sectorsForFund(fund);
  const maxPct = Math.max(...fund.holdings.map((h) => h.percentage), 1);

  return (
    <section className="fund-detail" aria-labelledby="fund-detail-title">
      <div className="fund-detail__header">
        <div className="fund-detail__identity">
          <FundLogo fund={fund} size={56} />
          <div>
            <p className="fund-detail__eyebrow">
              {fund.manager} · {fund.structure}
            </p>
            <h2 id="fund-detail-title">
              {fund.ticker}
              <span>{fund.name}</span>
            </h2>
          </div>
        </div>
        <button type="button" className="ghost-btn" onClick={onClose}>
          ← All funds
        </button>
      </div>

      <p className="fund-detail__desc">{fund.description}</p>

      <div className="stat-grid">
        <Stat label="Market price" value={formatMoney(fund.price)} hint={fund.priceAsOf} />
        <Stat label="NAV / share" value={formatMoney(fund.nav)} hint={`As of ${fund.navDate}`} />
        <Stat
          label="Premium / discount"
          value={
            premium === null ? "—" : `${premium > 0 ? "+" : ""}${premium}%`
          }
          hint="Price vs NAV"
          tone={premium !== null && premium > 50 ? "warn" : undefined}
        />
        <Stat
          label="Expense ratio"
          value={`${fund.expenseRatio.toFixed(2)}%`}
          hint={`Mgmt fee ${fund.managementFee.toFixed(2)}%`}
        />
        <Stat label="AUM" value={fund.aum} hint={fund.exchange} />
        <Stat label="Inception / listing" value={fund.inception} hint={fund.status === "ipo_pending" ? "Expected" : "Listed"} />
      </div>

      {fund.expenseNote ? (
        <p className="fund-detail__note">{fund.expenseNote}</p>
      ) : null}

      <div className="fund-detail__split">
        <div className="holdings-panel">
          <div className="holdings-panel__header">
            <h3>Holdings</h3>
            <p>
              As of {fund.holdingsAsOf} · {fund.holdingsSource}
            </p>
          </div>
          <ul className="holdings-list">
            {fund.holdings.map((h) => (
              <li key={`${h.name}-${h.sector}`}>
                <div className="holdings-list__row">
                  <div>
                    <strong>{h.name}</strong>
                    <span>{h.sector}</span>
                  </div>
                  <em>{h.percentage.toFixed(2)}%</em>
                </div>
                <div className="holdings-list__bar" aria-hidden>
                  <span style={{ width: `${(h.percentage / maxPct) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <SectorPieChart
          sectors={sectors}
          title={`${fund.ticker} sectors`}
          subtitle="Hover a color to inspect each sector"
        />
      </div>

      <p className="fund-detail__disclaimer">
        Holdings and NAVs are compiled from fund websites and SEC filings and may lag
        current marks. Market prices shown are placeholders until a live quote API is
        wired. Not investment advice.
      </p>
    </section>
  );
}

function Stat({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "warn";
}) {
  return (
    <div className={`stat${tone ? ` stat--${tone}` : ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      {hint ? <small>{hint}</small> : null}
    </div>
  );
}
