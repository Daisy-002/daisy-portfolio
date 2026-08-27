import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollRibbons() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ["-4%", "14%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["8%", "-12%"]);
  return <div className="fixed inset-0 z-[15] pointer-events-none overflow-hidden mix-blend-screen" aria-hidden="true">
    <motion.div style={{ y: y1 }} className="ribbon ribbon-one" />
    <motion.div style={{ y: y2 }} className="ribbon ribbon-two" />
    <div className="ribbon ribbon-three" />
  </div>;
}
