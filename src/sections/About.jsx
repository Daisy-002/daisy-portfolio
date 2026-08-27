import { motion } from "framer-motion";
import { useRef } from "react";
import PhraseField from "../components/PhraseField";
import { useSectionTransition } from "../hooks/useSectionTransition";

export default function About() {
 const sectionRef=useRef(null); const {scale,rotateX,opacity}=useSectionTransition(sectionRef);
 return <section id="about" ref={sectionRef} style={{perspective:1200}} className="relative section-orbit min-h-screen w-full overflow-hidden px-10 sm:px-20 flex items-center">
  <PhraseField page="about" />
  <motion.div style={{scale,rotateX,opacity,transformStyle:"preserve-3d"}} className="relative z-10 grid sm:grid-cols-[1.15fr_.85fr] gap-12 sm:gap-24 items-center w-full">
   <div>
    <p className="font-mono text-xs tracking-[.3em] text-accent uppercase mb-6">02 — Introduction</p>
    <h2 className="font-display text-4xl sm:text-6xl leading-[1.02]">Building the parts of a <span className="italic text-mute">CS degree</span> that don't fit on a transcript.</h2>
    <p className="mt-8 text-base text-mute max-w-xl leading-relaxed">I learn by getting my hands dirty: understand the problem, build a version, find what breaks, and improve it. Projects, DSA, databases, and experiments are all part of the same loop.</p>
    <button onClick={()=>document.getElementById('story')?.scrollIntoView({behavior:'smooth'})} className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 font-mono text-[10px] uppercase tracking-widest hover:border-accent hover:text-accent transition-colors">Explore the details <span>↓</span></button>
   </div>
   <div className="relative h-[330px] sm:h-[470px]">
    <div className="absolute inset-[7%] rounded-full border border-white/10" />
    <div className="absolute inset-[18%] rounded-full border border-dashed border-accent/25 animate-[spin_36s_linear_infinite]" />
    <div className="absolute inset-[31%] rounded-full bg-gradient-to-br from-accent/25 to-clay/10 blur-xl" />
    <div className="absolute left-0 top-10 rounded-2xl border border-white/10 bg-surface/70 backdrop-blur p-5 font-mono text-xs text-mute">learn → build</div>
    <div className="absolute right-0 bottom-12 rounded-2xl border border-white/10 bg-surface/70 backdrop-blur p-5 font-mono text-xs text-mute">test → refine</div>
   </div>
  </motion.div>
 </section>;
}
