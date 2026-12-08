type Props = {
  size?: number;
};

export function BrandMark({ size = 48 }: Props) {
  return (
    <span className="brand__mark" aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/holdco-mark.png"
        alt=""
        width={size}
        height={size}
        draggable={false}
      />
    </span>
  );
}
