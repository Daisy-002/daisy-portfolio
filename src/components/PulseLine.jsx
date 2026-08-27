import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useMemo } from "react";

// Wave geometry, in the SVG's own coordinate space (viewBox 0 0 24 1000).
// Kept well inside the container's actual pixel width (see className below)
// so it never reaches the content gutter regardless of viewport size.
const CENTER_X = 12;
const AMPLITUDE = 7;
const CYCLES = 7; // full S-curves from top to bottom of the viewport

function waveX(t) {
  return CENTER_X + AMPLITUDE * Math.sin(t * CYCLES * Math.PI * 2);
}

// The one wavy line that runs through the whole site — confined to a
// narrow gutter on the left edge, well clear of pl-10/pl-20 content.
export default function PulseLine() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 22,
    mass: 0.3,
  });

  // static guide path, sampled once
  const pathD = useMemo(() => {
    const points = [];
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      points.push(`${waveX(t).toFixed(2)},${(t * 1000).toFixed(1)}`);
    }
    return `M${points.join(" L")}`;
  }, []);

  const cx = useTransform(smooth, (t) => waveX(t));
  const cy = useTransform(smooth, (t) => t * 1000);

  return (
    <div
      className="fixed left-3 sm:left-5 top-0 h-screen w-6 sm:w-8 z-40 pointer-events-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 1000"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
      >
        {/* faint static guide */}
        <path
          d={pathD}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        {/* progress fill, drawn as the user scrolls */}
        <motion.path
          d={pathD}
          fill="none"
          stroke="url(#pulse-gradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: smooth }}
        />
        <defs>
          <linearGradient id="pulse-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5B6EF5" />
            <stop offset="100%" stopColor="#E8542A" />
          </linearGradient>
        </defs>
        <motion.circle
          cx={cx}
          cy={cy}
          r="3.2"
          fill="#5B6EF5"
          style={{ filter: "drop-shadow(0 0 6px rgba(91,110,245,0.9))" }}
        />
      </svg>
    </div>
  );
}
