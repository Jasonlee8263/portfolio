import { useEffect, useState } from "react";
import { motion, animate } from "framer-motion";

const ease = [0.76, 0, 0.24, 1];

// Counts 0 → 100, then the panel wipes up to reveal the page.
const Preloader = ({ onDone }) => {
  const [n, setN] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    const c = animate(0, 100, {
      duration: 1.7,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => setTimeout(() => setLeaving(true), 150),
    });
    return () => {
      c.stop();
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <motion.div
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      animate={leaving ? { clipPath: "inset(0 0 100% 0)" } : {}}
      transition={{ duration: 0.9, ease }}
      onAnimationComplete={() => {
        if (leaving) {
          document.documentElement.style.overflow = "";
          onDone();
        }
      }}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-void p-6 md:p-10"
    >
      <div className="flex items-center justify-between font-mono text-xs text-muted">
        <span>Jonghyuk Lee — Portfolio</span>
        <span>©2026</span>
      </div>
      <div className="overflow-hidden">
        <motion.p
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="font-display text-[11vw] font-bold leading-[0.9] tracking-tight text-ink md:text-[7vw]"
        >
          Full stack, <span className="text-gradient">end to end.</span>
        </motion.p>
      </div>
      <div className="flex items-end justify-between">
        <div className="h-px w-1/2 bg-edge">
          <div className="h-px bg-gradient-to-r from-violet via-cyan to-rose" style={{ width: `${n}%` }} />
        </div>
        <span className="font-display text-7xl font-bold tabular-nums leading-none text-ink md:text-9xl">{n}</span>
      </div>
    </motion.div>
  );
};

export default Preloader;
