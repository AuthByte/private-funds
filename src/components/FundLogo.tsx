import type { Fund } from "@/data/funds";

type Props = {
  fund: Fund;
  size?: number;
};

export function FundLogo({ fund, size = 40 }: Props) {
  const initials = fund.ticker.slice(0, 3);
  return (
    <div
      className="fund-logo"
      style={{
        width: size,
        height: size,
        background: fund.logoColor,
        fontSize: size * 0.28,
      }}
      aria-hidden
    >
      {fund.ticker === "RVI" || fund.ticker === "RVII" ? (
        <RobinhoodMark />
      ) : fund.ticker === "DXYZ" ? (
        <DestinyMark />
      ) : fund.ticker === "VCX" ? (
        <FundriseMark />
      ) : fund.ticker === "ARKVX" ? (
        <ArkMark />
      ) : (
        initials
      )}
    </div>
  );
}

function RobinhoodMark() {
  return (
    <svg viewBox="0 0 24 24" width="58%" height="58%" fill="none">
      <path
        d="M12 3c-2.8 3.4-4.2 6.2-4.2 9.1A4.2 4.2 0 0 0 12 16.3a4.2 4.2 0 0 0 4.2-4.2C16.2 9.2 14.8 6.4 12 3Z"
        fill="#fff"
      />
      <path
        d="M8.2 17.4c1.1.7 2.4 1.1 3.8 1.1s2.7-.4 3.8-1.1"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DestinyMark() {
  return (
    <svg viewBox="0 0 24 24" width="62%" height="62%" fill="none">
      <circle cx="12" cy="12" r="7.5" stroke="#F8FAFC" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2.2" fill="#F8FAFC" />
      <path d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3" stroke="#F8FAFC" strokeWidth="1.4" />
    </svg>
  );
}

function FundriseMark() {
  return (
    <svg viewBox="0 0 24 24" width="60%" height="60%" fill="none">
      <path
        d="M5 18V7.5L12 4l7 3.5V18"
        stroke="#fff"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M9 18v-5h6v5" stroke="#fff" strokeWidth="1.7" />
    </svg>
  );
}

function ArkMark() {
  return (
    <svg viewBox="0 0 24 24" width="62%" height="62%" fill="none">
      <path
        d="M12 4 4.5 19h3.2l1.5-3.4h5.6L16.3 19H19.5L12 4Z"
        fill="#fff"
      />
      <path d="M10.2 13.2h3.6L12 9.2l-1.8 4Z" fill="#5B21B6" />
    </svg>
  );
}
