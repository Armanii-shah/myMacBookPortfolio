/* ========================================
   ScrollProgress — Top Progress Bar
   - Thin green bar at the very top of viewport
   - Fills based on scroll position (0% → 100%)
   - Uses Framer Motion useScroll for performance
   ======================================== */

import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  /* Track page scroll progress (0 to 1) */
  const { scrollYProgress } = useScroll();

  /* Smooth spring physics for the bar width */
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-primary origin-left z-[60]"
    />
  );
};

export default ScrollProgress;
