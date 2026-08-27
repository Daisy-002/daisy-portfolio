import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { projects } from "../data/projects";
import PhraseField from "../components/PhraseField";
import { useSectionTransition } from "../hooks/useSectionTransition";

const AUTO_ROTATE_MS = 5000;
const PAUSE_AFTER_INTERACTION_MS = 6000;

export default function Projects() {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const pauseTimer = useRef(null);
  const sectionRef = useRef(null);
  const { scale, rotateX, opacity } = useSectionTransition(sectionRef);

  const active = projects[index];

  const go = useCallback((dir) => {
    setIndex((i) => (i + dir + projects.length) % projects.length);
  }, []);

  const interact = useCallback(() => {
    setPaused(true);
    if (pauseTimer.current) clearTimeout(pauseTimer.current);
    pauseTimer.current = setTimeout(() => setPaused(false), PAUSE_AFTER_INTERACTION_MS);
  }, []);

  const goManual = useCallback(
    (dir) => {
      interact();
      go(dir);
    },
    [go, interact]
  );

  // auto-rotation
  useEffect(() => {
    if (paused || expanded) return;
    const t = setInterval(() => go(1), AUTO_ROTATE_MS);
    return () => clearInterval(t);
  }, [paused, expanded, go]);

  // keyboard nav
  useEffect(() => {
    const onKey = (e) => {
      if (expanded) {
        if (e.key === "Escape") setExpanded(false);
        return;
      }
      if (e.key === "ArrowLeft") goManual(-1);
      if (e.key === "ArrowRight") goManual(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goManual, expanded]);

  useEffect(() => () => clearTimeout(pauseTimer.current), []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ perspective: 1200 }}
      className="relative min-h-screen w-full py-28 sm:py-36 pl-10 sm:pl-20 pr-6 sm:pr-16 flex flex-col justify-center overflow-hidden"
    >
      {/* ambient background that tints toward the active project's accent */}
      <motion.div
        className="absolute inset-0 -z-10 pointer-events-none"
        animate={{
          background: `radial-gradient(60% 50% at 70% 40%, ${active.accent}14, transparent 70%)`,
        }}
        transition={{ duration: 0.8 }}
      />

      <PhraseField page="projects" />

      <motion.div style={{ scale, rotateX, opacity, transformStyle: "preserve-3d" }}>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-4"
      >
        03 — Selected work
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.05 }}
        className="font-display text-4xl sm:text-6xl mb-16 sm:mb-20 max-w-3xl"
      >
        Shipped &gt; perfect. But not careless.
      </motion.h2>

      {/* carousel track */}
      <div
        className="relative h-[420px] sm:h-[460px] flex items-center justify-center"
        style={{ perspective: 1000 }}
      >
        {projects.map((p, i) => {
          let offset = i - index;
          if (offset > projects.length / 2) offset -= projects.length;
          if (offset < -projects.length / 2) offset += projects.length;
          const isActive = offset === 0;
          const abs = Math.abs(offset);
          if (abs > 1) return null;

          return (
            <motion.div
              key={p.id}
              animate={{
                x: `${offset * 62}%`,
                scale: isActive ? 1 : 0.78,
                opacity: abs > 1 ? 0 : isActive ? 1 : 0.35,
                filter: isActive ? "blur(0px)" : "blur(2px)",
                rotateY: isActive ? 0 : offset > 0 ? -22 : 22,
                zIndex: isActive ? 10 : 5 - abs,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 30 }}
              drag={isActive ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragStart={interact}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) goManual(1);
                else if (info.offset.x > 80) goManual(-1);
              }}
              onClick={() => {
                if (isActive) {
                  interact();
                  setExpanded(true);
                } else {
                  goManual(i - index);
                }
              }}
              className="absolute w-[82%] sm:w-[46%] max-w-lg cursor-pointer"
            >
              <div
                className="rounded-2xl border p-6 sm:p-8 backdrop-blur-sm transition-colors"
                style={{
                  borderColor: isActive ? `${p.accent}55` : "rgba(255,255,255,0.1)",
                  background: "rgba(21,21,25,0.7)",
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-mute tracking-widest">
                    {p.number}
                  </span>
                  <span
                    className="font-mono text-[10px] uppercase tracking-widest rounded-full px-3 py-1 border"
                    style={{ color: p.accent, borderColor: `${p.accent}55` }}
                  >
                    {p.status}
                  </span>
                </div>
                <div className="h-28 sm:h-32 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] mb-6 flex items-center justify-center overflow-hidden relative">
                  <PreviewGlyph kind={p.kind} accent={p.accent} active={isActive} />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-mute">{p.tagline}</p>
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-mute"
                  >
                    Click to explore
                    <span className="w-4 h-px bg-mute" />
                  </motion.span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* controls */}
      <div className="flex items-center gap-6 mt-10 font-mono text-xs uppercase tracking-widest text-mute">
        <button
          onClick={() => goManual(-1)}
          className="hover:text-bone transition-colors"
          aria-label="Previous project"
        >
          ← Prev
        </button>
        <span className="text-bone">
          {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </span>
        <button
          onClick={() => goManual(1)}
          className="hover:text-bone transition-colors"
          aria-label="Next project"
        >
          Next →
        </button>

        {/* auto-advance countdown — fills up, then the carousel moves on */}
        <div className="h-[3px] w-20 sm:w-28 rounded-full bg-white/10 overflow-hidden">
          {!paused && !expanded && (
            <motion.div
              key={`${index}-progress`}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: AUTO_ROTATE_MS / 1000, ease: "linear" }}
              className="h-full rounded-full"
              style={{ background: active.accent }}
            />
          )}
        </div>

        <span className="ml-auto hidden sm:inline text-mute/60">
          {paused ? "Paused — drag, click, or use ← →" : "Auto-playing — interact to pause"}
        </span>
      </div>
      </motion.div>

      <AnimatePresence>
        {expanded && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpanded(false)}
              className="fixed inset-0 bg-ink/85 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              onClick={() => setExpanded(false)}
              className="fixed inset-0 z-[70] flex items-center justify-center p-6"
            >
              <div onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl rounded-2xl border border-white/10 bg-surface p-8 sm:p-10 max-h-[85vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-mute tracking-widest">
                    {active.number} / {String(projects.length).padStart(2, "0")}
                  </span>
                  <span
                    className="font-mono text-[10px] uppercase tracking-widest rounded-full px-3 py-1 border"
                    style={{ color: active.accent, borderColor: `${active.accent}55` }}
                  >
                    {active.status}
                  </span>
                </div>

                <div className="h-32 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] mb-6 flex items-center justify-center overflow-hidden">
                  <PreviewGlyph kind={active.kind} accent={active.accent} active large />
                </div>

                <h3 className="font-display text-3xl sm:text-4xl mb-6">
                  {active.title}
                </h3>

                <DetailBlock label="Problem" text={active.problem} />
                <DetailBlock label="Solution" text={active.solution} />

                <div className="mb-6">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-mute">
                    Key features
                  </span>
                  <ul className="mt-2 space-y-1.5">
                    {active.features.map((f) => (
                      <li key={f} className="text-sm text-bone/90 flex gap-2">
                        <span style={{ color: active.accent }}>—</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <DetailBlock label="Challenges" text={active.challenges} />
                <DetailBlock label="Lessons learned" text={active.lessons} />

                <div className="flex flex-wrap gap-2 mb-8">
                  {active.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] uppercase tracking-widest text-bone/80 border border-white/15 rounded-full px-3 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6">
                  <a
                    href={active.github}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs uppercase tracking-widest text-bone hover:text-accent transition-colors"
                  >
                    GitHub ↗
                  </a>
                  {active.live && (
                    <a
                      href={active.live}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs uppercase tracking-widest text-bone hover:text-accent transition-colors"
                    >
                      Live ↗
                    </a>
                  )}
                  <button
                    onClick={() => setExpanded(false)}
                    className="ml-auto font-mono text-xs uppercase tracking-widest text-mute hover:text-bone transition-colors"
                  >
                    Close ↑
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}

function DetailBlock({ label, text }) {
  return (
    <div className="mb-6">
      <span className="font-mono text-[10px] uppercase tracking-widest text-mute">
        {label}
      </span>
      <p className="mt-2 text-sm text-bone/90 leading-relaxed">{text}</p>
    </div>
  );
}

// small animated glyph per project "kind" — stands in for a real screenshot
function PreviewGlyph({ kind, accent = "#5B6EF5", active, large }) {
  const arrowStyle = { color: accent };
  if (kind === "ai") {
    return (
      <div className="flex items-center gap-3 font-mono text-[10px] text-mute uppercase tracking-widest">
        <span>Input</span>
        <motion.span
          animate={active ? { opacity: [0.3, 1, 0.3] } : {}}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={arrowStyle}
        >
          →
        </motion.span>
        <span>Model</span>
        <motion.span
          animate={active ? { opacity: [0.3, 1, 0.3] } : {}}
          transition={{ duration: 1.8, repeat: Infinity, delay: 0.3 }}
          style={arrowStyle}
        >
          →
        </motion.span>
        <span>Grade</span>
      </div>
    );
  }
  if (kind === "system") {
    return (
      <div className="flex items-center gap-2 font-mono text-[10px] text-mute uppercase tracking-widest">
        {["Req", "App", "DB", "Res"].map((s, i) => (
          <span key={s} className="flex items-center gap-2">
            {i > 0 && <span style={arrowStyle}>→</span>}
            <span className="border border-white/15 rounded px-2 py-1">{s}</span>
          </span>
        ))}
      </div>
    );
  }
  return (
    <div className={`w-full h-full flex flex-col justify-end gap-2 ${large ? "p-6" : "p-4"}`}>
      {[60, 90, 40].map((w, i) => (
        <motion.div
          key={i}
          initial={{ width: 0 }}
          animate={{ width: `${w}%` }}
          transition={{ duration: 1, delay: i * 0.15 }}
          className="h-2 rounded-full"
          style={{ background: `${accent}33` }}
        />
      ))}
    </div>
  );
}
