// Subtle Christmas snowfall & warm golden sparkle particles — pure CSS,
// GPU-composited, pointer-events-none, disabled for prefers-reduced-motion.
const FLAKES = [
  { left: "4%", size: 4, duration: 18, delay: -3, opacity: 0.42, drift: "18px", gold: false },
  { left: "11%", size: 4, duration: 22, delay: -11, opacity: 0.4, drift: "-14px", gold: true },
  { left: "18%", size: 5, duration: 16, delay: -6, opacity: 0.36, drift: "22px", gold: false },
  { left: "26%", size: 3, duration: 24, delay: -15, opacity: 0.32, drift: "-18px", gold: false },
  { left: "34%", size: 4, duration: 19, delay: -2, opacity: 0.42, drift: "14px", gold: true },
  { left: "42%", size: 3, duration: 21, delay: -9, opacity: 0.32, drift: "-20px", gold: false },
  { left: "51%", size: 5, duration: 17, delay: -13, opacity: 0.36, drift: "20px", gold: false },
  { left: "59%", size: 4, duration: 23, delay: -4, opacity: 0.38, drift: "-12px", gold: true },
  { left: "67%", size: 4, duration: 20, delay: -10, opacity: 0.38, drift: "16px", gold: false },
  { left: "75%", size: 3, duration: 25, delay: -17, opacity: 0.3, drift: "-16px", gold: false },
  { left: "83%", size: 5, duration: 18, delay: -7, opacity: 0.4, drift: "22px", gold: true },
  { left: "91%", size: 3, duration: 21, delay: -1, opacity: 0.34, drift: "-15px", gold: false },
  { left: "96%", size: 4, duration: 19, delay: -12, opacity: 0.36, drift: "12px", gold: false },
  { left: "22%", size: 4, duration: 26, delay: -19, opacity: 0.28, drift: "10px", gold: false },
  { left: "63%", size: 4, duration: 22, delay: -8, opacity: 0.3, drift: "-14px", gold: false },
  { left: "87%", size: 3, duration: 24, delay: -14, opacity: 0.32, drift: "14px", gold: true }
] as const;

export default function WinterAtmosphere() {
  return (
    <div
      className="winter-snow-layer fixed inset-0 z-30 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {FLAKES.map((flake, idx) => (
        <span
          key={idx}
          className={`winter-snowflake ${flake.gold ? "winter-snowflake--gold" : ""}`}
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--snow-drift": flake.drift
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
