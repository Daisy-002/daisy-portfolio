import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const cards = [
  ["01", "Mindset", "Still figuring it out. Still building.", "A 4-year plan toward something real by 2030.", "I'm building toward something significant by 2030. That is a target, not a guarantee, so the useful part is the work done each week—not pretending the destination is already secured."],
  ["02", "Approach", "Learn it. Break it. Build it again.", "Working examples beat polished explanations.", "The loop is simple: understand the problem, build a version, find what breaks, then improve it. Tutorials only matter if they eventually turn into something you can test."],
  ["03", "Skills", "Code. Interfaces. Data. AI.", "Java · SQL · React · JavaScript · Git · Docker", "Languages: Java, SQL, Python (beginner). Frontend: React, JavaScript, HTML/CSS, Tailwind, React Router. Tools: Git/GitHub, Docker, Firebase, Supabase (PostgreSQL), Vite, Axios. AI/Data: LLM API integration and Streamlit."],
  ["04", "Process", "Small systems beat heroic bursts.", "A repeatable loop for learning and building.", "Practice, build, review what failed, and choose the next gap. A system survives the weeks when motivation disappears, which makes it more useful than relying on occasional bursts of energy."],
  ["05", "Ideas", "Ideas are cheap. Building is the interesting part.", "Not every concept deserves to become a project.", "Some ideas stay parked deliberately. The test is whether the problem is worth solving and whether I am willing to do the unglamorous work needed to make the solution real."],
];

export default function Story() {
  const [open, setOpen] = useState(null);
  const c = cards.find((x) => x[0] === open);

  return (
    <section id="story" className="relative section-orbit min-h-screen w-full overflow-hidden px-10 sm:px-20 py-24 flex items-center">
      <div className="relative z-10 w-full">
        <p className="font-mono text-xs tracking-[.3em] text-accent uppercase mb-5">03 — The details</p>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <h2 className="font-display text-4xl sm:text-6xl max-w-2xl">Five fragments. <span className="italic text-mute">One direction.</span></h2>
          <p className="font-mono text-[10px] uppercase tracking-widest text-mute">Click a card to expand</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((x, i) => (
            <motion.button key={x[0]} onClick={() => setOpen(x[0])} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }} whileHover={{ y: -5, borderColor: "rgba(91,110,245,.6)" }} className={`text-left min-h-[210px] rounded-2xl border border-white/10 bg-surface/70 backdrop-blur p-6 ${i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
              <span className="font-mono text-[10px] tracking-widest uppercase text-accent">({x[0]}) {x[1]}</span>
              <h3 className="font-display text-2xl leading-tight mt-5">{x[2]}</h3>
              <p className="text-sm text-mute mt-3 leading-relaxed">{x[3]}</p>
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {c && (
          <motion.div className="fixed inset-0 z-[100] grid place-items-center p-5 sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <div className="absolute inset-0 bg-ink/85 backdrop-blur-md" />
            <motion.article initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .96 }} onClick={(e) => e.stopPropagation()} className="relative z-10 w-full max-w-2xl max-h-[80vh] overflow-auto rounded-3xl border border-white/15 bg-surface p-8 sm:p-12 shadow-2xl">
              <span className="font-mono text-[10px] tracking-widest uppercase text-accent">({c[0]}) {c[1]}</span>
              <h3 className="font-display text-3xl sm:text-5xl leading-tight mt-4">{c[2]}</h3>
              <p className="mt-7 text-mute leading-relaxed text-base sm:text-lg">{c[4]}</p>
              <button onClick={() => setOpen(null)} className="mt-10 font-mono text-[10px] uppercase tracking-widest text-mute hover:text-bone">Close ×</button>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
