import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type FAQItem = {
  question: string;
  answer: string;
};

type Props = {
  faqs: ReadonlyArray<FAQItem>;
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export default function FAQ({ faqs }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const formatAnswer = (answer: string) => {
    if (answer.includes("\n-")) {
      const lines = answer.split("\n");
      return (
        <div className="space-y-2">
          {lines.map((line, idx) => {
            if (line.trim().startsWith("-")) {
              return (
                <motion.div 
                  key={idx} 
                  className="flex items-start gap-3 pl-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <span className="text-olu-green mt-1.5 flex-shrink-0 text-lg">•</span>
                  <span className="flex-1">{line.replace(/^-\s*/, "")}</span>
                </motion.div>
              );
            }
            return line.trim() ? <p key={idx}>{line}</p> : null;
          })}
        </div>
      );
    }
    return <p>{answer}</p>;
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid gap-3.5 sm:gap-4 md:gap-5">
        {faqs.map((faq, index) => (
          <div key={index} className="group relative">
            <div
              className={`relative bg-gradient-to-br from-white to-olu-cream/40 rounded-2xl border-2 overflow-hidden transition-all duration-300 ${
                openIndex === index
                  ? "border-olu-green shadow-lg shadow-olu-green/15"
                  : "border-olu-beige hover:border-olu-green/50 hover:shadow-md"
              }`}
            >
              {/* Decorative accent */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-olu-green via-olu-seafoam to-olu-green transition-opacity duration-300 ${
                  openIndex === index ? "opacity-100" : "opacity-0 group-hover:opacity-40"
                }`}
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => toggleItem(index)}
                className="w-full px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 text-left flex items-center justify-between gap-3 sm:gap-4 hover:bg-white/60 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olu-green rounded-2xl"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                  <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-olu-green/15 to-olu-seafoam/15 flex items-center justify-center border border-olu-green/25">
                    <span className="text-xs sm:text-sm font-bold text-olu-green">
                      {index + 1}
                    </span>
                  </div>

                  <h3
                    className={`font-bold text-sm sm:text-base md:text-lg leading-snug transition-colors duration-200 flex-1 ${
                      openIndex === index ? "text-olu-ink" : "text-olu-ink/90 group-hover:text-olu-ink"
                    }`}
                  >
                    {faq.question}
                  </h3>
                </div>

                <div
                  className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-olu-green/10 flex items-center justify-center transition-transform duration-300 border border-olu-green/20 ${
                    openIndex === index ? "rotate-180 bg-olu-green/20" : ""
                  }`}
                >
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 text-olu-green"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-6 md:px-8 pb-5 sm:pb-6 pt-3 border-t border-olu-beige/60 bg-white/80">
                      <div className="text-olu-body leading-relaxed text-sm md:text-base space-y-2.5 pl-0 sm:pl-14">
                        {formatAnswer(faq.answer)}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
