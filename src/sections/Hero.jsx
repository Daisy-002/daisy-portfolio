import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import PhraseField from "../components/PhraseField";
import heroImage from "../assets/hero.jpg";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -70]);
  return <section id="home" ref={ref} className="relative h-screen w-full overflow-hidden">
    <PhraseField page="home" />
    <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.8}} className="absolute top-8 left-10 sm:left-20 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center font-mono text-xs">D</motion.div>
    <motion.div style={{scale,opacity,y}} className="relative z-10 w-full h-full">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_42%,rgba(91,110,245,.18),transparent_30%),radial-gradient(circle_at_25%_75%,rgba(232,84,42,.12),transparent_30%)]" />
      <div className="absolute inset-0 flex items-center px-10 sm:px-20 pt-10">
        <div className="relative w-full grid sm:grid-cols-[1fr_auto] items-center gap-8 sm:gap-16">
          <div className="relative z-20">
            <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="font-mono text-xs sm:text-sm tracking-[.3em] text-accent uppercase mb-5">CS student · builder</motion.p>
            <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:1,delay:.15}} className="font-display text-[22vw] sm:text-[12vw] leading-[.78] tracking-tight italic text-accent sm:ml-[8vw]">DAISY</motion.h1>
            <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.55}} className="font-display text-[7vw] sm:text-[2.8vw] italic text-mute mt-8 max-w-xl">turning ideas into things that work.</motion.p>
            <p className="mt-8 font-mono text-[11px] sm:text-xs text-mute uppercase tracking-widest">Bengaluru, India · Scaler School of Technology</p>
          </div>
          <motion.div initial={{opacity:0,scale:.82}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.3}} className="relative justify-self-center sm:justify-self-end">
            <div className="absolute -inset-5 rounded-full border border-dashed border-accent/30 animate-[spin_24s_linear_infinite]" />
            <div className="w-52 h-52 sm:w-[28vw] sm:h-[28vw] max-w-[430px] max-h-[430px] rounded-full border-2 border-white/50 bg-surface overflow-hidden shadow-[0_0_70px_rgba(91,110,245,.22)]">
              <img src={heroImage} alt="Daisy" className="w-full h-full object-cover" onError={(e)=>{e.currentTarget.style.display='none'}} />
              
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
    <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}} className="absolute bottom-10 left-10 sm:left-20 font-mono text-[10px] tracking-[.3em] uppercase text-mute flex items-center gap-3"><span className="w-8 h-px bg-mute/50"/> Scroll down</motion.div>
  </section>;
}
