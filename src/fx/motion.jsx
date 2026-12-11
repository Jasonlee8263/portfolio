import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { motion, useMotionValue, useSpring } from "framer-motion";

/* ---------- Smooth scroll (Lenis) + shared scroll velocity ---------- */

const VelocityCtx = createContext(null);
export const useScrollVelocity = () => useContext(VelocityCtx);

export const SmoothScroll = ({ children }) => {
  const velocity = useMotionValue(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", (l) => velocity.set(l.velocity));
    // Handle in-page links ourselves: sections already carry scroll-margin for the
    // fixed nav, so no extra offset; "#top" always means the very top of the page.
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
      const id = a.getAttribute("href").slice(1);
      const el = id === "top" ? 0 : document.getElementById(id);
      if (el === null) return;
      e.preventDefault();
      lenis.scrollTo(el);
      history.replaceState(
        null,
        "",
        id === "top" ? location.pathname : `#${id}`,
      );
    };
    document.addEventListener("click", onClick);
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, [velocity]);
  return (
    <VelocityCtx.Provider value={velocity}>{children}</VelocityCtx.Provider>
  );
};

/* ---------- Magnetic: element drifts toward the pointer ---------- */

export const Magnetic = ({ children, strength = 0.35, className = "" }) => {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.4 });
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.4 });
  const onMove = (e) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

/* ---------- SplitReveal: words/letters rise into view ---------- */

export const SplitReveal = ({
  text,
  className = "",
  stagger = 0.03,
  delay = 0,
}) => (
  <motion.span
    className={`inline-block ${className}`}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-60px" }}
    transition={{ staggerChildren: stagger, delayChildren: delay }}
    aria-label={text}
  >
    {text.split(" ").map((word, wi) => (
      <span
        key={wi}
        aria-hidden
        className="inline-block overflow-hidden pb-[0.08em] align-bottom"
      >
        {word.split("").map((ch, ci) => (
          <motion.span
            key={ci}
            className="inline-block"
            variants={{
              hidden: { y: "110%", rotate: 6 },
              show: {
                y: 0,
                rotate: 0,
                transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {ch}
          </motion.span>
        ))}
        {wi < text.split(" ").length - 1 && " "}
      </span>
    ))}
  </motion.span>
);

/* ---------- Live local clock ---------- */

const fmt = () =>
  new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Denver",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());

export const LocalClock = () => {
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t}</span>;
};
