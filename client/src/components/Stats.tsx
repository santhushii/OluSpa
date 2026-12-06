import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useMotionPreference } from "../hooks/useMotionPreset";

type Stat = {
  number: number;
  suffix?: string;
  label: string;
  description?: string;
};

type Props = {
  stats: ReadonlyArray<Stat>;
};

function AnimatedNumber({ value, suffix = "", duration = 1600, reduceMotion = false }: { value: number; suffix?: string; duration?: number; reduceMotion?: boolean }) {
  const [count, setCount] = useState(reduceMotion ? value : 0);
  const [hasAnimated, setHasAnimated] = useState(reduceMotion);

  useEffect(() => {
    if (reduceMotion) {
      setCount(value);
      setHasAnimated(true);
      return;
    }
    if (!hasAnimated) {
      const increment = value / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
          setHasAnimated(true);
        } else {
          setCount(current);
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [value, duration, hasAnimated, reduceMotion]);

  return <>{Math.floor(count)}{suffix}</>;
}

export default function Stats({ stats }: Props) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const reduceMotion = useMotionPreference();

  return (
    <div ref={ref} className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:gap-6 md:grid-cols-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-olu-beige bg-white/95 p-4 sm:p-5 md:p-6 text-center shadow-[0_14px_34px_rgba(46,139,87,0.08)] transition-transform duration-300 hover:-translate-y-1"
        >
          <div className="absolute inset-x-4 top-3.5 h-px bg-gradient-to-r from-transparent via-olu-gold/60 to-transparent opacity-80" />
          <div className="absolute -bottom-12 left-1/2 h-20 w-32 -translate-x-1/2 rounded-full bg-olu-green/12 blur-2xl" />
          <div className="relative">
            <p className="text-[10px] uppercase tracking-[0.35em] text-olu-gold font-semibold mb-2 sm:mb-3">
              {String(index + 1).padStart(2, "0")}
            </p>
            <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-olu-green font-serifDisplay drop-shadow-sm mb-1.5 sm:mb-2">
              {isInView ? (
                <AnimatedNumber value={stat.number} suffix={stat.suffix} reduceMotion={Boolean(reduceMotion)} />
              ) : (
                `${stat.number}${stat.suffix ?? ""}`
              )}
            </div>
            <h3 className="text-sm sm:text-base md:text-lg font-semibold text-olu-ink mb-1">{stat.label}</h3>
            {stat.description && (
              <p className="text-xs sm:text-sm text-olu-body/80 leading-snug">{stat.description}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

