import { useScroll, useTransform } from "framer-motion";

// Gives a section a cinematic entrance (zoom + tilt up from below) and exit
// (zoom + tilt away at the top) as it scrolls through the viewport — the
// "next card focuses into place" feeling, without needing route-based
// page transitions.
//
// progress: 0   → section's bottom edge is entering the viewport bottom
//           0.5 → section is fully in view
//           1   → section's top edge is leaving the viewport top
export function useSectionTransition(ref) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.9, 1, 1, 0.94]);
  const rotateX = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [8, 0, 0, -5]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return { scale, rotateX, opacity };
}
