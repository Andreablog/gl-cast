import { type CSSProperties, useId } from "react";

type Props = {
  size?: number;
  compact?: boolean;
  mark?: string;
  label?: string;
  className?: string;
};

const WING_L =
  "44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35";
const WING_R =
  "53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35";
const CORE = "48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92 48.64 43.78";

export function GlCast({
  size = 24,
  compact,
  mark = "#110FFF",
  label = "Loading",
  className,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const isCompact = compact || size <= 20;
  const t = isCompact
    ? "translate(12.4 10.4) scale(0.77)"
    : "translate(14 12) scale(0.74)";
  const drop = isCompact
    ? "0,-6.8 4.1,1.6 0,3.7 -4.1,1.6"
    : "0,-5.2 3.2,1.2 0,2.9 -3.2,1.2";
  const path = isCompact ? 'path("M50 13 L50 42")' : 'path("M50 15 L50 43")';

  const style = {
    width: size,
    height: size,
    display: "inline-grid",
    color: mark,
    lineHeight: 0,
  } as CSSProperties;

  return (
    <span className={className} role="status" aria-label={label} style={style}>
      <style>{css(uid, path)}</style>
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        fill="none"
        aria-hidden="true"
        style={{ display: "block", overflow: "visible" }}
      >
        <g transform={t}>
          <polygon className={`${uid}wings`} points={WING_L} />
          <polygon className={`${uid}wings`} points={WING_R} />
          <polygon className={`${uid}core`} points={CORE} />
        </g>
        <polygon className={`${uid}drop`} points={drop} />
      </svg>
    </span>
  );
}

function css(id: string, path: string) {
  return `
.${id}wings, .${id}core, .${id}drop { fill: currentColor; }
.${id}core {
  transform-box: fill-box;
  transform-origin: center;
  animation: ${id}receive 1.9s cubic-bezier(.22,1,.36,1) infinite;
}
.${id}drop {
  offset-path: ${path};
  offset-rotate: 0deg;
  animation: ${id}drop 1.9s cubic-bezier(.55,.06,.9,.35) infinite;
}
@keyframes ${id}drop {
  0% { offset-distance: 0%; opacity: 0; }
  8% { opacity: 1; }
  52% { offset-distance: 100%; opacity: 1; }
  58% { offset-distance: 100%; opacity: 0; }
  100% { offset-distance: 100%; opacity: 0; }
}
@keyframes ${id}receive {
  0%, 48% { transform: scale(1); }
  58% { transform: scale(1.16); }
  72%, 100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .${id}drop { animation: none; opacity: 0; }
  .${id}core { animation: none; }
}
`;
}
