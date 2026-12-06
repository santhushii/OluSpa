import type { Feature } from "../types/content";

type Props = Omit<Feature, "key"> & {
  onClick?: () => void;
};

export default function FeatureCard({ title, description, image, alt, onClick }: Props) {
  return (
    <article
      className="group h-full overflow-hidden rounded-[26px] border border-olu-beige bg-white shadow-[0_14px_34px_rgba(47,47,47,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:border-olu-gold/50 hover:shadow-[0_24px_50px_rgba(46,139,87,0.14)] cursor-pointer flex flex-col focus-within:ring-2 focus-within:ring-olu-green focus-within:ring-offset-2"
      onClick={onClick}
    >
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-olu-beige">
        <img
          src={image}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur-sm px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-white border border-white/20">
          <span className="h-1.5 w-1.5 rounded-full bg-olu-gold" aria-hidden="true" />
          Spa
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="inline-flex items-center gap-2.5 text-[10px] tracking-[0.42em] uppercase text-olu-gold font-semibold">
          <span className="h-px w-5 bg-olu-gold/60" aria-hidden="true" />
          Signature
          <span className="h-px w-5 bg-olu-gold/60" aria-hidden="true" />
        </span>

        <h3 className="mt-3 text-xl sm:text-2xl font-bold text-olu-ink font-serifDisplay group-hover:text-olu-green transition-colors duration-200">
          {title}
        </h3>

        <p className="mt-2.5 text-sm sm:text-[15px] text-olu-body leading-relaxed">
          {description}
        </p>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClick?.();
          }}
          aria-label={`Discover ${title}`}
          className="mt-auto inline-flex items-center gap-2 pt-5 text-xs sm:text-sm font-semibold text-olu-green transition-colors hover:text-olu-green700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olu-green rounded"
        >
          <span>Discover Treatment</span>
          <svg
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </button>
      </div>
    </article>
  );
}
