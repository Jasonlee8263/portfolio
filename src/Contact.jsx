import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { PROFILE } from "./content";

const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;
const FORM_ENABLED = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

const field =
  "mt-1.5 w-full rounded-xl border border-edge bg-white/[0.03] px-4 py-2.5 text-ink placeholder:text-muted outline-none transition focus:border-cyan/70 focus:bg-white/[0.06] focus:ring-4 focus:ring-cyan/10";

const LINKS = [
  { icon: FiMail, label: PROFILE.email, href: `mailto:${PROFILE.email}` },
  {
    icon: FaLinkedin,
    label: "linkedin.com/in/jason-jonghyuk",
    href: PROFILE.linkedin,
  },
  { icon: FaGithub, label: "github.com/Jasonlee8263", href: PROFILE.github },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error | invalid

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (status !== "sending") setStatus("idle");
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (status === "sending") return;
    if (!form.name.trim() || !form.message.trim()) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          message: form.message.trim(),
          to_name: PROFILE.name,
        },
        PUBLIC_KEY,
      )
      .then(
        () => {
          setStatus("sent");
          setForm({ name: "", email: "", message: "" });
        },
        () => setStatus("error"),
      );
  };

  return (
    <div
      className={`grid gap-12 ${FORM_ENABLED ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-display text-5xl font-bold leading-[1.02] tracking-tight text-ink md:text-7xl">
          Let&apos;s build
          <br />
          <span className="text-gradient animate-shimmer">something real.</span>
        </p>
        <p className="mt-6 max-w-md text-lg text-body">
          I&apos;m open to full stack and AI engineering roles. Email is the
          fastest way to reach me.
        </p>
        <ul className="mt-8 space-y-3">
          {LINKS.map(({ icon: Icon, label, href }) => (
            <li key={href}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group inline-flex items-center gap-3 text-lg text-ink transition hover:text-cyan"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-edge bg-white/[0.04] text-muted transition group-hover:border-cyan/60 group-hover:text-cyan">
                  <Icon />
                </span>
                {label}
                <FiArrowUpRight className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
              </a>
            </li>
          ))}
        </ul>
      </motion.div>

      {FORM_ENABLED && (
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="space-y-4 rounded-3xl border border-edge bg-white/[0.03] p-7 backdrop-blur"
        >
          <fieldset
            disabled={status === "sending"}
            className="space-y-4 disabled:opacity-70"
          >
            <label className="block text-sm font-medium text-ink">
              Name
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                required
                className={field}
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                required
                className={field}
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Message
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={onChange}
                required
                className={field}
              />
            </label>
          </fieldset>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-gradient-to-r from-violet via-cyan to-violet bg-[length:200%_auto] px-5 py-3 text-sm font-semibold text-void transition-[background-position] duration-700 hover:bg-right disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="min-h-[1.25rem] text-center text-sm">
            {status === "sent" && (
              <span className="text-lime">
                Thanks! I&apos;ll get back to you soon.
              </span>
            )}
            {status === "invalid" && (
              <span className="text-rose">
                Please add your name and a message.
              </span>
            )}
            {status === "error" && (
              <span className="text-rose">
                Something went wrong. Please email me directly.
              </span>
            )}
          </p>
        </motion.form>
      )}
    </div>
  );
};

export default Contact;
