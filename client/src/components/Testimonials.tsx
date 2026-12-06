type Testimonial = {
  name: string;
  location?: string;
  rating: number;
  text: string;
  date?: string;
};

type Props = {
  testimonials: ReadonlyArray<Testimonial>;
};

export default function Testimonials({ testimonials }: Props) {
  return (
    <div className="grid gap-5 sm:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((testimonial, index) => {
        const initials = testimonial.name
          .split(" ")
          .map((part) => part[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();

        return (
          <article
            key={index}
            className="flex flex-col justify-between rounded-2xl border border-olu-beige bg-white/95 p-5 sm:p-6 shadow-[0_12px_30px_rgba(46,139,87,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-olu-gold/50 hover:shadow-[0_20px_44px_rgba(46,139,87,0.12)]"
          >
            <div>
              {/* Rating Stars */}
              <div
                className="flex items-center justify-between mb-4"
                aria-label={`Rated ${testimonial.rating} out of 5 stars`}
              >
                <div className="flex gap-1" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 sm:w-5 sm:h-5 ${
                        i < testimonial.rating ? "text-olu-gold" : "text-olu-beige"
                      }`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                {testimonial.date && (
                  <span className="text-[11px] font-medium text-olu-body/65">
                    {testimonial.date}
                  </span>
                )}
              </div>

              {/* Quote */}
              <blockquote className="text-sm sm:text-[15px] text-olu-body leading-relaxed mb-5">
                “{testimonial.text}”
              </blockquote>
            </div>

            {/* Guest Author */}
            <div className="flex items-center gap-3 border-t border-olu-beige/80 pt-4">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full bg-olu-green/12 border border-olu-green/25 text-xs font-bold text-olu-green flex-shrink-0"
                aria-hidden="true"
              >
                {initials}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm text-olu-ink truncate">{testimonial.name}</p>
                {testimonial.location && (
                  <p className="text-xs text-olu-body/75 truncate">{testimonial.location}</p>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
