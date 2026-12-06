import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
  subdued?: boolean;
  id?: string;
  leaf?: boolean;
};

export default function Section({ title, children, subdued = false, id, leaf = false }: Props) {
  const sectionBackground = subdued
    ? "from-white via-olu-cream/95 to-olu-beige/40"
    : "from-white/95 via-olu-cream/85 to-white/90";

  return (
    <section
      id={id}
      className={`${leaf ? "section-leaf" : ""} relative py-8 sm:py-12 md:py-16 lg:py-20`}
      aria-labelledby={id ? `${id}-title` : undefined}
    >
      <div className="mx-auto max-w-container px-3 sm:px-4">
        <div
          className={`relative overflow-hidden rounded-3xl sm:rounded-[32px] border border-olu-beige/90 bg-gradient-to-br ${sectionBackground} shadow-[0_20px_50px_rgba(46,139,87,0.08)]`}
        >
          {/* Decorative Gold Top Line */}
          <div
            className="absolute inset-x-8 sm:inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-olu-gold/70 to-transparent"
            aria-hidden="true"
          />

          <div className="relative px-4 py-7 sm:px-6 sm:py-10 md:px-10 md:py-12 lg:px-12 lg:py-14">
            <h2
              id={id ? `${id}-title` : undefined}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-olu-ink font-serifDisplay tracking-[0.03em] sm:tracking-[0.05em] leading-tight"
            >
              {title}
            </h2>

            {/* Decorative Underline with Festive Gold Sparkle */}
            <div className="flex items-center gap-2 mt-3 sm:mt-4 mb-6 sm:mb-8" aria-hidden="true">
              <div className="h-1 w-16 sm:w-24 bg-gradient-to-r from-olu-green via-olu-gold to-olu-green rounded-full" />
              <svg className="h-3.5 w-3.5 text-olu-gold flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
              </svg>
            </div>

            <div className="mt-4 sm:mt-6">
              {children}
            </div>
          </div>

          {/* Subtle Brand Background Glows */}
          <div
            className="pointer-events-none absolute -bottom-24 right-[-60px] h-48 w-48 rounded-full bg-olu-green/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-12 left-[-40px] h-32 w-32 rounded-full bg-olu-gold/10 blur-2xl"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
