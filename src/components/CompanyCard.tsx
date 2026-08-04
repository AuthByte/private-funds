"use client";

import type { CompanyProfile } from "@/data/companies";

type Props = {
  company: CompanyProfile;
  holdingPct?: number;
  sector?: string;
  onBack: () => void;
};

export function CompanyCard({ company, holdingPct, sector, onBack }: Props) {
  return (
    <div className="company-card pie-panel">
      <div className="company-card__header">
        <div>
          <p className="company-card__eyebrow">Private company</p>
          <h2>{company.name}</h2>
          {sector ? <p className="company-card__sector">{sector}</p> : null}
        </div>
        <button type="button" className="ghost-btn" onClick={onBack}>
          ← Sectors
        </button>
      </div>

      <p className="company-card__desc">{company.description}</p>

      <div className="company-card__stats">
        <div>
          <span>Founded</span>
          <strong>{company.founded}</strong>
        </div>
        <div>
          <span>Valuation</span>
          <strong>{company.valuation}</strong>
        </div>
        <div>
          <span>Latest round</span>
          <strong>{company.series}</strong>
        </div>
        {holdingPct !== undefined ? (
          <div>
            <span>Fund weight</span>
            <strong>{holdingPct.toFixed(2)}%</strong>
          </div>
        ) : null}
      </div>

      <a
        className="company-card__link"
        href={company.website}
        target="_blank"
        rel="noopener noreferrer"
      >
        Visit website
        <span aria-hidden>↗</span>
      </a>

      <p className="company-card__note">
        Valuation and round data are from public reporting and may lag private
        transactions. Not investment advice.
      </p>
    </div>
  );
}
