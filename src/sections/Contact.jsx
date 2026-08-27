import { motion } from "framer-motion";
import { useRef } from "react";
import { useSectionTransition } from "../hooks/useSectionTransition";

const email = "daisypruthi07@gmail.com";
const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

export default function Contact() {
  const sectionRef = useRef(null);
  const { scale, rotateX, opacity } = useSectionTransition(sectionRef);
  return (
    <section id="contact" ref={sectionRef} style={{ perspective: 1200 }} className="relative section-orbit min-h-screen overflow-hidden w-full py-28 sm:py-36 pl-10 sm:pl-20 pr-6 sm:pr-16 flex flex-col justify-center">
      <motion.div style={{ scale, rotateX, opacity, transformStyle: "preserve-3d" }}>
        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-4">05 — Start a thread</motion.p>
        <motion.div className="absolute right-[6%] top-1/2 -translate-y-1/2 w-[46vw] h-[46vw] sm:w-[24vw] sm:h-[24vw] max-w-[420px] max-h-[420px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle at 35% 35%, rgba(91,110,245,0.30), rgba(232,84,42,0.14) 55%, transparent 75%)", border: "1px solid rgba(255,255,255,0.1)" }} />
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-display leading-[0.95] tracking-tight max-w-4xl">
            <span className="block text-[8vw] sm:text-[3.2vw] italic text-mute font-light">between what's shipped</span>
            <span className="block text-[13vw] sm:text-[6.5vw]">&amp; <span className="italic text-accent">what's next.</span></span>
          </h2>
          <a href={gmailCompose} target="_blank" rel="noreferrer" className="mt-10 inline-flex items-center gap-4 rounded-full border border-white/20 bg-surface/60 px-7 py-4 font-mono text-xs uppercase tracking-widest text-bone hover:bg-accent hover:text-ink hover:border-accent transition-all">Email me <span className="text-lg">↗</span></a>
          <div className="mt-16 sm:mt-24 flex flex-wrap gap-x-12 gap-y-4">
            <a href={gmailCompose} target="_blank" rel="noreferrer" className="group/link"><div className="font-mono text-[10px] uppercase tracking-widest text-mute mb-1">Email</div><div className="text-lg group-hover/link:text-accent transition-colors">{email}</div></a>
            <a href="https://github.com/Daisy-002" target="_blank" rel="noreferrer" className="group/link"><div className="font-mono text-[10px] uppercase tracking-widest text-mute mb-1">GitHub</div><div className="text-lg group-hover/link:text-accent transition-colors">Daisy-002</div></a>
          </div>
          <p className="mt-16 sm:mt-24 font-mono text-[10px] uppercase tracking-[0.25em] text-mute/50 max-w-md border-t border-white/10 pt-4">For internships, collaboration, or a project worth building.</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
