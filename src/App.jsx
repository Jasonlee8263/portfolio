import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  animate,
  useReducedMotion,
  MotionConfig,
} from "framer-motion";
import {
  FiArrowUpRight,
  FiDownload,
  FiMail,
  FiMapPin,
  FiAward,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { FaGithub, FaLinkedin, FaApple, FaGooglePlay } from "react-icons/fa";
import profile from "./assets/profile.jpg";
import Contact from "./Contact";
import Preloader from "./fx/Preloader";
import Cursor from "./fx/Cursor";
import {
  SmoothScroll,
  Magnetic,
  SplitReveal,
  LocalClock,
  useScrollVelocity,
} from "./fx/motion";

import {
  PROFILE,
  STATS,
  EXPERIENCE,
  FEATURED,
  PROJECTS,
  ARCHIVE,
  HACKATHONS,
  SKILLS,
  EDUCATION,
} from "./content";

const HeroGL = lazy(() => import("./fx/HeroGL"));

// The WebGL hero is decoration: if its chunk fails to load, drop it, keep the page.
class Decoration extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const LG = "(min-width: 1024px)";
const useMedia = (query) => {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return match;
};

const NAV = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "hackathons", label: "Hackathons" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const ROTATING = [
  "mobile apps people use.",
  "LLM pipelines at scale.",
  "data platforms on AWS.",
  "full stack products.",
];

const ease = [0.22, 1, 0.36, 1];
const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease },
};

// Renders `**bold**` segments as emphasis.
const Rich = ({ text }) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <strong key={i} className="font-semibold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );

// Tracks the pointer inside an element and exposes it as --x/--y for the .spotlight effect.
const useSpotlight = () => {
  const ref = useRef(null);
  const onMouseMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return { ref, onMouseMove };
};

const Card = ({ as: Tag = "div", className = "", children, ...rest }) => {
  const s = useSpotlight();
  return (
    <Tag
      ref={s.ref}
      onMouseMove={s.onMouseMove}
      className={`spotlight rounded-3xl border border-edge bg-panel backdrop-blur-sm transition-opacity duration-500 lg:group-hover/list:opacity-40 lg:group-hover/item:!opacity-100 ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
};

const Tags = ({ items }) => (
  <ul className="flex flex-wrap gap-1.5">
    {items.map((t) => (
      <li
        key={t}
        className="rounded-full border border-edge bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-body"
      >
        {t}
      </li>
    ))}
  </ul>
);

const Dash = ({ children }) => (
  <li className="relative pl-5 before:absolute before:left-0 before:top-[0.72em] before:h-px before:w-2.5 before:bg-gradient-to-r before:from-violet before:to-cyan">
    {children}
  </li>
);

/* ---------- Background ---------- */

const Backdrop = () => {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 120, damping: 20 });
  const sy = useSpring(y, { stiffness: 120, damping: 20 });
  const bg = useTransform(
    [sx, sy],
    ([a, b]) =>
      `radial-gradient(600px circle at ${a}px ${b}px, rgba(139,123,255,0.10), transparent 60%)`,
  );
  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -left-[10%] -top-[20%] h-[60vmax] w-[60vmax] animate-aurora rounded-full bg-violet/25 blur-[120px]" />
      <div className="absolute -right-[15%] top-[5%] h-[50vmax] w-[50vmax] animate-aurora-slow rounded-full bg-cyan/15 blur-[120px]" />
      <div className="absolute bottom-[-25%] left-[25%] h-[45vmax] w-[45vmax] animate-aurora rounded-full bg-rose/10 blur-[140px]" />
      <div className="grid-bg absolute inset-0" />
      <motion.div className="absolute inset-0" style={{ background: bg }} />
      <div className="grain absolute inset-0" />
    </div>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-violet via-cyan to-rose"
    />
  );
};

/* ---------- Navbar ---------- */

const Navbar = () => {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // The hero is observed too, so scrolling back to the top clears the pill.
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) =>
            e.isIntersecting &&
            setActive(e.target.id === "top" ? "" : e.target.id),
        ),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [{ id: "top" }, ...NAV].forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease, delay: 0.2 }}
      className="fixed inset-x-0 top-4 z-40 flex justify-center px-4"
    >
      <nav className="flex items-center gap-1 rounded-full border border-edge bg-void/60 p-1.5 pl-4 shadow-[0_8px_40px_-12px_rgba(139,123,255,0.4)] backdrop-blur-xl">
        <a
          href="#top"
          className="mr-2 font-display text-sm font-bold tracking-tight text-ink"
        >
          JL<span className="text-cyan">.</span>
        </a>
        <ul className="hidden items-center md:flex">
          {NAV.map((n) => (
            <li key={n.id} className="relative">
              {active === n.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <a
                href={`#${n.id}`}
                className={`relative block px-3.5 py-1.5 text-sm transition-colors ${active === n.id ? "text-ink" : "text-muted hover:text-ink"}`}
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="mx-2 hidden font-mono text-[11px] text-muted lg:inline">
          Lehi <LocalClock />
        </span>
        <a
          href={PROFILE.resume}
          target="_blank"
          rel="noreferrer"
          className="ml-1 rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-void transition hover:bg-cyan"
        >
          Resume
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="ml-1 flex h-8 w-8 items-center justify-center rounded-full text-ink transition hover:bg-white/10 md:hidden"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute left-4 right-4 top-16 rounded-3xl border border-edge bg-void/90 p-2 shadow-2xl backdrop-blur-xl md:hidden"
          >
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 font-display text-lg ${active === n.id ? "bg-white/10 text-ink" : "text-body"}`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

/* ---------- Hero ---------- */

const SplitName = ({ text, delay = 0 }) => (
  <span aria-hidden className="inline-block overflow-hidden pb-2 align-bottom">
    {text.split("").map((ch, i) => (
      <motion.span
        key={i}
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, ease, delay: delay + i * 0.035 }}
      >
        {ch === " " ? " " : ch}
      </motion.span>
    ))}
  </span>
);

const Rotator = () => {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % ROTATING.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <span className="relative inline-grid">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={ROTATING[i]}
          initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.6, ease }}
          className="text-gradient animate-shimmer col-start-1 row-start-1 whitespace-nowrap"
        >
          {ROTATING[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const Portrait = () => {
  const large = useMedia(LG);
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 15 });
  const sry = useSpring(ry, { stiffness: 150, damping: 15 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 18);
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, ease, delay: 0.5 }}
      style={{ perspective: 800 }}
      className="relative flex shrink-0 items-center justify-center lg:h-[26rem] lg:w-[26rem] xl:h-[30rem] xl:w-[30rem]"
    >
      {large && (
        <div className="pointer-events-none absolute -inset-16">
          <Decoration>
            <Suspense fallback={null}>
              <HeroGL />
            </Suspense>
          </Decoration>
        </div>
      )}
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        style={{ rotateX: srx, rotateY: sry }}
        className="relative h-40 w-40 rounded-[2rem] p-[2px] lg:h-56 lg:w-56 xl:h-64 xl:w-64"
      >
        <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
          <div className="absolute left-1/2 top-1/2 h-[180%] w-[180%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow bg-[conic-gradient(from_0deg,#8b7bff,#38e1f5,#ff6fb5,#b8f36a,#8b7bff)]" />
        </div>
        <img
          src={profile}
          alt={PROFILE.name}
          width="256"
          height="256"
          className="relative h-full w-full rounded-[calc(2rem-2px)] object-cover"
        />
        <div className="absolute -inset-6 -z-10 rounded-full bg-violet/30 blur-3xl" />
      </motion.div>
    </motion.div>
  );
};

const parseStat = (value) => value.match(/^([^\d]*)([\d,.]+)(.*)$/);

const CountUp = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [shown, setShown] = useState(() => {
    const m = parseStat(value);
    return m ? `${m[1]}0${m[3]}` : value;
  });
  useEffect(() => {
    const match = parseStat(value);
    if (!match || !inView) return;
    const target = parseFloat(match[2].replace(/,/g, ""));
    const controls = animate(0, target, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) =>
        setShown(`${match[1]}${Math.round(v).toLocaleString()}${match[3]}`),
    });
    return () => controls.stop();
  }, [inView, value]);
  return <span ref={ref}>{shown}</span>;
};

const Hero = () => (
  <section
    id="top"
    className="relative flex min-h-[100svh] flex-col justify-center pb-16 pt-32"
  >
    <div className="flex flex-col-reverse items-start gap-12 lg:flex-row lg:items-center lg:justify-between">
      <div className="min-w-0 max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="inline-flex items-center gap-2 rounded-full border border-edge bg-white/[0.03] px-3 py-1 font-mono text-xs text-body backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
          </span>
          AI Engineer @ Pattern · <FiMapPin className="inline" />{" "}
          {PROFILE.location}
        </motion.p>
        <h1 className="mt-6 font-display text-5xl font-bold leading-[0.95] tracking-tight text-ink sm:text-7xl md:text-8xl">
          <span className="sr-only">Jonghyuk Lee</span>
          <SplitName text="Jonghyuk" delay={0.1} />
          <br />
          <SplitName text="Lee" delay={0.4} />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            aria-hidden
            className="text-cyan"
          >
            .
          </motion.span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.7 }}
          className="mt-6 font-display text-2xl font-medium text-body xl:text-3xl"
        >
          {PROFILE.role} who builds <Rotator />
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.85 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-body"
        >
          {PROFILE.intro}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 1 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noreferrer"
              data-cursor="open"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-violet via-cyan to-violet bg-[length:200%_auto] px-6 py-3 text-sm font-semibold text-void transition-[background-position] duration-700 hover:bg-right"
            >
              <FiDownload /> Download resume
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-edge bg-white/[0.03] px-6 py-3 text-sm font-medium text-ink backdrop-blur transition hover:border-white/30 hover:bg-white/[0.07]"
            >
              <FiMail /> Get in touch
            </a>
          </Magnetic>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2.5 text-muted transition hover:-translate-y-0.5 hover:text-ink"
          >
            <FaGithub size={22} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 text-muted transition hover:-translate-y-0.5 hover:text-ink"
          >
            <FaLinkedin size={22} />
          </a>
        </motion.div>
      </div>
      <Portrait />
    </div>

    <motion.dl
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease, delay: 1.15 }}
      className="mt-20 grid grid-cols-2 gap-3 md:grid-cols-4"
    >
      {STATS.map((s) => (
        <Card key={s.label} className="p-5">
          <dt className="sr-only">{s.label}</dt>
          <dd className="font-display text-4xl font-bold tracking-tight text-ink">
            <CountUp value={s.value} />
          </dd>
          <dd className="mt-2 text-sm leading-snug text-muted">{s.label}</dd>
        </Card>
      ))}
    </motion.dl>
  </section>
);

/* ---------- Marquee ---------- */

const Marquee = () => {
  const velocity = useScrollVelocity();
  const skew = useSpring(
    useTransform(velocity, [-60, 0, 60], [12, 0, -12], { clamp: true }),
    { stiffness: 200, damping: 30 },
  );
  const items = SKILLS.flatMap((s) => s.items).filter((t) => !t.includes("("));
  const row = [...items, ...items];
  return (
    <div className="relative -mx-6 overflow-hidden border-y border-edge py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <motion.div
        style={{ skewX: skew }}
        className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]"
      >
        {row.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-2xl font-medium text-muted/80 md:text-3xl"
          >
            {t}
            <span className="text-violet">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

/* ---------- Sections ---------- */

const Section = ({ id, index, title, kicker, children }) => (
  <section id={id} className="scroll-mt-24 py-24 md:py-32">
    <motion.div {...reveal} className="mb-12 md:mb-16">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
        {index} — {kicker}
      </p>
      <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink md:text-7xl">
        <SplitReveal text={title} />
      </h2>
    </motion.div>
    {children}
  </section>
);

const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div ref={ref} className="relative">
      <div className="absolute bottom-0 left-[7px] top-2 w-px bg-edge md:left-[calc(220px+7px)]" />
      <motion.div
        style={{ height }}
        className="absolute left-[7px] top-2 w-px bg-gradient-to-b from-violet via-cyan to-rose md:left-[calc(220px+7px)]"
      />
      <div className="space-y-16">
        {EXPERIENCE.map((job) => (
          <motion.article
            key={job.company}
            {...reveal}
            className="relative grid gap-6 md:grid-cols-[220px_1fr]"
          >
            <div className="pl-8 md:pl-0 md:pr-10 md:text-right">
              <h3 className="font-display text-3xl font-bold text-ink">
                {job.company}
              </h3>
              <p className="mt-1 font-mono text-xs text-muted">
                {job.location}
              </p>
            </div>
            <div className="space-y-6 pl-8">
              {job.roles.map((r) => (
                <div key={r.title} className="relative">
                  <span className="absolute -left-8 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border border-cyan/60 bg-void">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_12px_2px_rgba(56,225,245,0.7)]" />
                  </span>
                  <Card className="p-6 md:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-lg font-semibold text-ink">
                        {r.title}
                      </p>
                      <p className="font-mono text-xs text-cyan">{r.period}</p>
                    </div>
                    <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-body">
                      {r.bullets.map((b) => (
                        <Dash key={b}>
                          <Rich text={b} />
                        </Dash>
                      ))}
                    </ul>
                  </Card>
                </div>
              ))}
              <Tags items={job.stack} />
            </div>
          </motion.article>
        ))}
        <motion.article
          {...reveal}
          className="relative grid gap-6 md:grid-cols-[220px_1fr]"
        >
          <div className="pl-8 md:pl-0 md:pr-10 md:text-right">
            <h3 className="font-display text-3xl font-bold text-ink">
              Education
            </h3>
          </div>
          <div className="relative pl-8">
            <span className="absolute left-0 top-7 h-[15px] w-[15px] rounded-full border border-rose/60 bg-void" />
            <Card className="p-6 md:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-lg font-semibold text-ink">
                  {EDUCATION.school}
                </p>
                <p className="font-mono text-xs text-cyan">
                  {EDUCATION.period}
                </p>
              </div>
              <p className="mt-1 text-body">{EDUCATION.degree}</p>
              <p className="mt-3 text-sm text-muted">
                {EDUCATION.notes.join(" · ")}
              </p>
            </Card>
          </div>
        </motion.article>
      </div>
    </div>
  );
};

const storeIcon = (label) =>
  label === "App Store" ? (
    <FaApple />
  ) : label === "Google Play" ? (
    <FaGooglePlay />
  ) : (
    <FiArrowUpRight />
  );

const LinkRow = ({ links }) =>
  links.length > 0 && (
    <div className="flex flex-wrap gap-2">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-edge bg-white/[0.04] px-4 py-2 text-sm font-medium text-ink transition hover:border-cyan/60 hover:bg-cyan/10"
        >
          {storeIcon(l.label)} {l.label}
        </a>
      ))}
    </div>
  );

const Badges = ({ items }) => (
  <div className="flex flex-wrap gap-1.5">
    {items.map((b, i) => (
      <span
        key={b}
        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
          i === 0
            ? "bg-white/10 text-ink"
            : "bg-gradient-to-r from-violet/25 to-cyan/25 text-cyan"
        }`}
      >
        {b}
      </span>
    ))}
  </div>
);

const Featured = ({ p, i }) => (
  <motion.div
    {...reveal}
    transition={{ ...reveal.transition, delay: i * 0.12 }}
    className="group/item"
  >
    <Card className="group flex h-full flex-col gap-5 overflow-hidden p-7 md:p-8">
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
          i === 0 ? "bg-violet/30" : "bg-lime/20"
        } opacity-60`}
      />
      <div className="flex items-center gap-4">
        <motion.img
          whileHover={{ rotate: -6, scale: 1.08 }}
          src={p.icon}
          alt=""
          width="72"
          height="72"
          className="h-[72px] w-[72px] rounded-[18px] shadow-[0_10px_40px_-10px_rgba(139,123,255,0.6)] ring-1 ring-white/15"
        />
        <div>
          <p className="font-mono text-xs text-muted">{p.period}</p>
          <h3 className="font-display text-3xl font-bold text-ink">{p.name}</h3>
          <p className="text-sm text-body">{p.tagline}</p>
        </div>
      </div>
      <Badges items={p.badges} />
      <p className="text-[15px] text-body">{p.description}</p>
      <ul className="space-y-2.5 text-sm leading-relaxed text-body">
        {p.bullets.map((b) => (
          <Dash key={b}>
            <Rich text={b} />
          </Dash>
        ))}
      </ul>
      <div className="mt-auto space-y-5 pt-2">
        <Tags items={p.stack} />
        <LinkRow links={p.links} />
      </div>
    </Card>
  </motion.div>
);

const Projects = () => (
  <div className="space-y-6">
    <div className="group/list grid gap-6 lg:grid-cols-2">
      {FEATURED.map((p, i) => (
        <Featured key={p.name} p={p} i={i} />
      ))}
    </div>
    <div className="group/list grid gap-6 lg:grid-cols-3">
      {PROJECTS.map((p, i) => (
        <motion.div
          key={p.name}
          {...reveal}
          transition={{ ...reveal.transition, delay: i * 0.1 }}
          className="group/item"
        >
          <Card className="flex h-full flex-col gap-4 p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-muted">{p.period}</p>
                <h3 className="mt-1 font-display text-2xl font-bold text-ink">
                  {p.name}
                </h3>
                <p className="text-sm text-body">{p.tagline}</p>
              </div>
            </div>
            <Badges items={p.badges} />
            <p className="text-sm text-body">{p.description}</p>
            <ul className="space-y-2 text-sm leading-relaxed text-body">
              {p.bullets.map((b) => (
                <Dash key={b}>
                  <Rich text={b} />
                </Dash>
              ))}
            </ul>
            <div className="mt-auto space-y-4 pt-2">
              <Tags items={p.stack} />
              <LinkRow links={p.links} />
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  </div>
);

const Archive = () => (
  <div className="pt-16">
    <motion.div
      {...reveal}
      className="mb-6 flex items-end justify-between gap-4"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-cyan">
          Archive
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold text-ink md:text-3xl">
          More things I&apos;ve built solo
        </h3>
      </div>
      <span className="font-mono text-xs text-muted">
        {ARCHIVE.length} projects
      </span>
    </motion.div>
    <div className="group/list grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ARCHIVE.map((a, i) => (
        <motion.div
          key={a.name}
          {...reveal}
          transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }}
          className="group/item"
        >
          <Card className="flex h-full flex-col gap-3 p-6">
            <div className="flex items-center justify-between font-mono text-[11px] text-muted">
              <span className="text-cyan">{a.kind}</span>
              <span>{a.year}</span>
            </div>
            <h4 className="font-display text-xl font-bold text-ink">
              {a.name}
            </h4>
            <p className="text-sm leading-relaxed text-body">{a.description}</p>
            <div className="mt-auto pt-2">
              <Tags items={a.stack} />
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  </div>
);

const Hackathons = () => (
  <div>
    <motion.div
      {...reveal}
      className="mb-10 flex flex-wrap items-end gap-x-6 gap-y-2"
    >
      <span className="text-gradient animate-shimmer font-display text-[7rem] font-bold leading-none md:text-[10rem]">
        6×
      </span>
      <p className="max-w-sm pb-4 text-lg text-body">
        First-place finishes at hackathons across Utah, each built with a team
        under hackathon time limits.
      </p>
    </motion.div>
    <div className="group/list grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {HACKATHONS.map((h, i) => (
        <motion.div
          key={h.event}
          {...reveal}
          transition={{ ...reveal.transition, delay: (i % 3) * 0.1 }}
          className="group/item"
        >
          <Card
            as={h.link ? "a" : "div"}
            {...(h.link
              ? { href: h.link, target: "_blank", rel: "noreferrer" }
              : {})}
            className="group flex h-full flex-col overflow-hidden"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl">
              {h.image ? (
                <img
                  src={h.image}
                  alt={`${h.event} ${h.year}`}
                  loading="lazy"
                  style={
                    h.imagePosition
                      ? { objectPosition: h.imagePosition }
                      : undefined
                  }
                  className="h-full w-full object-cover object-[center_35%] transition duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_30%,rgba(139,123,255,0.5),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(56,225,245,0.4),transparent_60%)]">
                  <FiAward className="text-7xl text-ink/90 drop-shadow-[0_0_30px_rgba(56,225,245,0.8)]" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-void via-void/20 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-void/70 px-3 py-1 font-mono text-[11px] text-lime backdrop-blur">
                🏆 {h.result}
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-2 p-6 pt-2">
              <p className="font-mono text-xs text-muted">
                {h.event} · {h.year}
              </p>
              <h3 className="font-display text-xl font-bold text-ink">
                {h.project}
                {h.link && (
                  <FiArrowUpRight className="ml-1 inline text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" />
                )}
              </h3>
              <p className="text-sm leading-relaxed text-body">
                {h.description}
              </p>
              {h.stack && (
                <div className="mt-auto pt-3">
                  <Tags items={h.stack} />
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  </div>
);

const Skills = () => (
  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    {SKILLS.map((s, i) => (
      <motion.div
        key={s.group}
        {...reveal}
        transition={{ ...reveal.transition, delay: (i % 3) * 0.08 }}
      >
        <Card className="h-full p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan">
            {s.group}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {s.items.map((t) => (
              <li
                key={t}
                className="rounded-xl border border-edge bg-white/[0.03] px-3 py-1.5 text-sm text-ink transition hover:-translate-y-0.5 hover:border-violet/60 hover:bg-violet/10"
              >
                {t}
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>
    ))}
  </div>
);

const SEEN = "jl-intro-seen";

const App = () => {
  const [ready, setReady] = useState(() => {
    try {
      return (
        Boolean(window.location.hash) ||
        sessionStorage.getItem(SEEN) === "1" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    } catch {
      return true;
    }
  });
  const done = () => {
    try {
      sessionStorage.setItem(SEEN, "1");
    } catch {
      /* private mode */
    }
    setReady(true);
  };
  useEffect(() => {
    if (!ready || !window.location.hash) return;
    const el = document.getElementById(
      decodeURIComponent(window.location.hash.slice(1)),
    );
    if (el) requestAnimationFrame(() => el.scrollIntoView());
  }, [ready]);
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="min-h-screen overflow-x-clip font-sans text-body antialiased">
          <Backdrop />
          <Cursor />
          {!ready && <Preloader onDone={done} />}
          {ready && (
            <>
              <ScrollProgress />
              <Navbar />
              <main className="mx-auto max-w-6xl px-6">
                <Hero />
                <Marquee />
                <Section
                  id="experience"
                  index="01"
                  kicker="Where I've worked"
                  title="Experience"
                >
                  <Experience />
                </Section>
                <Section
                  id="projects"
                  index="02"
                  kicker="Things I've shipped"
                  title="Projects"
                >
                  <Projects />
                  <Archive />
                </Section>
                <Section
                  id="hackathons"
                  index="03"
                  kicker="Built under pressure"
                  title="Hackathons"
                >
                  <Hackathons />
                </Section>
                <Section id="skills" index="04" kicker="Toolbox" title="Skills">
                  <Skills />
                </Section>
                <Section
                  id="contact"
                  index="05"
                  kicker="Say hello"
                  title="Contact"
                >
                  <Contact />
                </Section>
              </main>
              <footer className="border-t border-edge">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted">
                  <p>
                    © {new Date().getFullYear()} {PROFILE.name}. Built with
                    React, Tailwind & Framer Motion.
                  </p>
                  <div className="flex gap-5">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-ink"
                    >
                      GitHub
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-ink"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:text-ink"
                    >
                      Email
                    </a>
                  </div>
                </div>
              </footer>
            </>
          )}
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
};

export default App;
