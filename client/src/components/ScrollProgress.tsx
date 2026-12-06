import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 h-1 bg-olu-green/15 origin-left pointer-events-none"
      style={{ scaleX }}
      aria-hidden="true"
    >
      <div className="h-full w-full bg-gradient-to-r from-olu-green via-olu-seafoam to-olu-gold" />
    </motion.div>
  );
}

