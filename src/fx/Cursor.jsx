import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const finePointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Dot follows exactly; ring trails with a spring and grows over interactive elements.
const Cursor = () => {
  const [enabled] = useState(finePointer);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [hidden, setHidden] = useState(true);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 });
  const label = useRef("");

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const t = e.target.closest?.(
        "a, button, input, textarea, label, [data-cursor]",
      );
      setHover(Boolean(t));
      label.current = t?.dataset?.cursor || "";
    };
    const leave = () => setHidden(true);
    const d = () => setDown(true);
    const u = () => setDown(false);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", d);
    window.addEventListener("pointerup", u);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", d);
      window.removeEventListener("pointerup", u);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const size = hover ? 64 : 36;
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] mix-blend-difference"
    >
      <motion.div style={{ x: rx, y: ry }} className="absolute left-0 top-0">
        <motion.div
          style={{ x: "-50%", y: "-50%" }}
          animate={{
            width: size,
            height: size,
            opacity: hidden ? 0 : 1,
            scale: down ? 0.8 : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="absolute left-0 top-0 rounded-full border border-white bg-white/0 data-[h=true]:bg-white"
          data-h={hover}
        />
      </motion.div>
      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <motion.div
          style={{ x: "-50%", y: "-50%" }}
          animate={{ opacity: hidden || hover ? 0 : 1 }}
          className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-white"
        />
      </motion.div>
    </div>
  );
};

export default Cursor;
