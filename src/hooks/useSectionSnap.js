import { useEffect, useRef } from "react";

export function useSectionSnap(ids) {
  const locked = useRef(false);
  useEffect(() => {
    let touchStart = 0;
    const move = (dir) => {
      if (locked.current || Math.abs(dir) < 8) return;
      const sections = ids.map(id => document.getElementById(id)).filter(Boolean);
      const current = sections.reduce((best, section, i) => {
        const d = Math.abs(section.getBoundingClientRect().top);
        return d < best.d ? { i, d } : best;
      }, { i: 0, d: Infinity }).i;
      const next = Math.max(0, Math.min(sections.length - 1, current + (dir > 0 ? 1 : -1)));
      if (next === current) return;
      locked.current = true;
      sections[next].scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => { locked.current = false; }, 850);
    };
    const wheel = (e) => {
      if (Math.abs(e.deltaY) < 18) return;
      if (window.innerWidth < 768) return;
      e.preventDefault();
      move(e.deltaY);
    };
    const start = (e) => { touchStart = e.changedTouches[0].clientY; };
    const end = (e) => { const delta = touchStart - e.changedTouches[0].clientY; if (Math.abs(delta) > 55) move(delta); };
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchend", end, { passive: true });
    return () => { window.removeEventListener("wheel", wheel); window.removeEventListener("touchstart", start); window.removeEventListener("touchend", end); };
  }, [ids]);
}
