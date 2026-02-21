import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      style={{
        scaleX,
        position: "fixed", top: 0, left: 0, right: 0,
        height: 2,
        background: "linear-gradient(90deg, #6366f1, #a855f7, #22d3ee)",
        transformOrigin: "left",
        zIndex: 9999,
      }}
    />
  );
};

export default ScrollProgress;