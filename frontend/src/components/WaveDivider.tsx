const curves = {
  arc: "M0 8 Q600 166 1200 8",
  wide: "M0 48 C390 192 640 -82 1200 50",
  ripples: "M0 50 Q60 118 120 50 T240 49 T360 50 T480 51 T600 50 T720 49 T840 50 T960 51 T1080 50 T1200 49",
};

type WaveProps = {
  variant: keyof typeof curves;
  className: string;
};

export default function WaveDivider({ variant, className }: WaveProps) {
  const height = variant !== "ripples"
    ? "h-[clamp(3rem,8vw,9rem)]"
    : "h-[clamp(1.25rem,3vw,4rem)]";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 100"
      preserveAspectRatio="none"
      className={`relative top-px block w-full fill-current ${height} ${className}`}
    >
      <path d={curves[variant] + " V100 H0 Z"} />
    </svg>
  );
}
