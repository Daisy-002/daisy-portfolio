import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { phrases } from "../data/phrases";

// A layer of atmospheric editorial phrases, scoped to one page/section.
// Pointer-events are disabled on the phrases themselves so they never
// block real interaction with the section beneath them.
export default function PhraseField({ page }) {
  const containerRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 → 1
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const items = phrases.filter((p) => p.page === page);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {items.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: p.opacity }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: i * 0.1 }}
          animate={{
            x: mouse.x * p.depth,
            y: mouse.y * p.depth,
          }}
          style={{
            position: "absolute",
            top: p.pos.top,
            left: p.pos.left,
            transform: `rotate(${p.rotate}deg)`,
            whiteSpace: "pre-line",
            lineHeight: 1.15,
          }}
          className={`${p.size} ${p.weight} text-bone uppercase max-w-[70vw] sm:max-w-sm`}
        >
          {p.text}
        </motion.div>
      ))}
    </div>
  );
}
