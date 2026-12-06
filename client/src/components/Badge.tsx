type Props = {
  label: string;
};

export default function Badge({ label }: Props) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-olu-gold/60 bg-black/40 backdrop-blur-md px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-olu-cream shadow-md">
      <svg
        className="h-3.5 w-3.5 text-olu-gold flex-shrink-0"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2l2.1 5.6 5.9.5-4.5 3.9 1.4 5.8L12 14.7 7.1 17.8l1.4-5.8L4 8.1l5.9-.5L12 2z" />
      </svg>
      <span>{label}</span>
    </span>
  );
}
