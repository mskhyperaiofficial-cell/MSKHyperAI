import React from "react";
import "@/App.css";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Rocket, Brain } from "lucide-react";
import { TiltCard } from "@/components/TiltCard";
import { TOOLS, FEATURES } from "@/data/tools";

const HERO_SPHERE =
  "https://images.unsplash.com/photo-1658487476847-a180f98870d0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHwyfHwzZCUyMGhvbG9ncmFwaGljJTIwZ2xhc3MlMjBzcGhlcmV8ZW58MHx8fHwxNzgzNzUwOTcxfDA&ixlib=rb-4.1.0&q=85";
const GRID_TEXTURE =
  "https://images.unsplash.com/photo-1689718107045-513b35f1a356?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMDNkJTIwZmxvYXRpbmclMjBzaGFwZXMlMjBkYXJrJTIwYmFja2dyb3VuZHxlbnwwfHx8fDE3ODM3NTA5NzB8MA&ixlib=rb-4.1.0&q=85";

/* ---------- Background glowing orbs ---------- */
const Orbs = () => (
  <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
    <motion.div
      className="absolute -top-40 -left-40 h-[50vw] w-[50vw] rounded-full bg-[#00F0FF]/20 blur-[130px]"
      animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
      transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute -bottom-52 -right-40 h-[50vw] w-[50vw] rounded-full bg-[#8A2BE2]/20 blur-[140px]"
      animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute top-1/3 right-1/4 h-[26vw] w-[26vw] rounded-full bg-[#FF007F]/15 blur-[120px]"
      animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
      transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
    />
  </div>
);

/* ---------- Navbar ---------- */
const Navbar = () => (
  <motion.nav
    data-testid="main-navbar"
    initial={{ y: -40, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.7, ease: "easeOut" }}
    className="fixed inset-x-0 top-0 z-50 mx-auto mt-4 flex w-[92%] max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[rgba(10,10,15,0.55)] px-5 py-3 backdrop-blur-2xl glass-edge"
  >
    <div className="flex items-center gap-2" data-testid="brand-logo">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00F0FF] to-[#8A2BE2] shadow-[0_0_20px_rgba(0,240,255,0.5)]">
        <Brain className="h-5 w-5 text-[#030305]" strokeWidth={2.4} />
      </div>
      <span className="font-display text-lg font-bold tracking-tight text-white">
        MSK<span className="text-gradient">HyperAI</span>
      </span>
    </div>
    <a
      href="#tools"
      data-testid="nav-explore-btn"
      className="group flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm font-medium text-white/80 transition-colors duration-300 hover:border-white/40 hover:text-white"
    >
      Explore Tools
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  </motion.nav>
);

/* ---------- Hero ---------- */
const Hero = () => {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <section
      data-testid="hero-section"
      className="relative flex min-h-screen items-center justify-center px-6 pt-28"
    >
      {/* Floating 3D spheres */}
      <motion.img
        src={HERO_SPHERE}
        alt=""
        aria-hidden="true"
        className="absolute left-[6%] top-[22%] hidden h-40 w-40 rounded-full object-cover opacity-80 mix-blend-screen blur-[1px] md:block"
        animate={{ y: [0, -26, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={HERO_SPHERE}
        alt=""
        aria-hidden="true"
        className="absolute right-[8%] bottom-[18%] hidden h-56 w-56 rounded-full object-cover opacity-70 mix-blend-screen md:block"
        animate={{ y: [0, 30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div
          variants={item}
          className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/80 backdrop-blur-md"
          data-testid="hero-badge"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" />
          Built for the next generation of students
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-4xl font-black leading-[1.05] tracking-tighter text-white sm:text-5xl lg:text-7xl"
          data-testid="hero-heading"
        >
          Next-Gen AI Tools <br />
          <span className="text-gradient">Built for Students</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-8 max-w-2xl text-base text-white/60 sm:text-lg"
          data-testid="hero-subtext"
        >
          A collection of AI-powered tools designed to help you study smarter,
          learn faster, and achieve more.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#tools"
            data-testid="hero-cta-primary"
            className="group relative flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00F0FF] to-[#8A2BE2] px-8 py-3.5 text-sm font-semibold text-[#030305] shadow-[0_0_30px_rgba(0,240,255,0.35)] transition-transform duration-300 hover:scale-105"
          >
            Discover the tools
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="https://aidoctor.study/"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-cta-secondary"
            className="rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white/85 backdrop-blur-md transition-colors duration-300 hover:border-white/40 hover:text-white"
          >
            Visit aidoctor.study
          </a>
        </motion.div>

        {/* Feature badges */}
        <motion.div
          variants={item}
          className="mt-14 flex flex-wrap items-center justify-center gap-3"
          data-testid="feature-badges"
        >
          {FEATURES.map(({ icon: Icon, label }) => (
            <div
              key={label}
              data-testid={`feature-badge-${label.toLowerCase().replace(/\s+/g, "-")}`}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white/75 backdrop-blur-md"
            >
              <Icon className="h-3.5 w-3.5 text-[#00F0FF]" />
              {label}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

/* ---------- Tools Grid ---------- */
const ToolCard = ({ tool, index }) => {
  const Icon = tool.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      className="h-full"
    >
      <TiltCard testId={`tool-card-${tool.id}`} glowColor={tool.glow}>
        <div
          className="flex h-full flex-col p-8"
          style={{ transform: "translateZ(45px)", transformStyle: "preserve-3d" }}
        >
          <div className="mb-6 flex items-center justify-between">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
              style={{ boxShadow: `0 0 24px rgba(${tool.glow},0.35)` }}
            >
              <Icon className="h-7 w-7" style={{ color: tool.accent }} strokeWidth={1.8} />
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
              {tool.status}
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold tracking-tight text-white">
            {tool.name}
          </h3>
          <p className="mt-4 flex-1 text-sm leading-relaxed text-white/60">
            {tool.description}
          </p>

          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`tool-launch-${tool.id}`}
            className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-white/40"
            style={{ boxShadow: `inset 0 0 0 0 rgba(${tool.glow},0)` }}
          >
            Launch tool
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: tool.accent }}
            />
          </a>
        </div>
      </TiltCard>
    </motion.div>
  );
};

const ToolsSection = () => (
  <section id="tools" data-testid="tools-section" className="relative px-6 py-32">
    <img
      src={GRID_TEXTURE}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.12] mix-blend-screen"
    />
    <div className="relative z-10 mx-auto max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#00F0FF]">
          The Toolkit
        </span>
        <h2 className="mt-4 font-display text-4xl font-bold tracking-tighter text-white sm:text-5xl">
          Tools that are <span className="text-gradient">live right now</span>
        </h2>
      </motion.div>

      <div
        className="grid grid-cols-1 gap-8 md:grid-cols-3"
        style={{ perspective: "1200px" }}
      >
        {TOOLS.map((tool, i) => (
          <ToolCard key={tool.id} tool={tool} index={i} />
        ))}
      </div>
    </div>
  </section>
);

/* ---------- Coming Soon ---------- */
const ComingSoon = () => (
  <section data-testid="coming-soon-section" className="relative px-6 pb-32">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mx-auto max-w-4xl"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-12 text-center backdrop-blur-xl glass-edge">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#8A2BE2]/25 blur-[100px]" />
        <div className="relative z-10">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-[#8A2BE2]/40 to-[#FF007F]/30 shadow-[0_0_30px_rgba(138,43,226,0.4)]"
          >
            <Rocket className="h-8 w-8 text-white" strokeWidth={1.8} />
          </motion.div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            More AI Tools <span className="text-gradient">coming soon</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-white/60">
            More AI-powered tools for students are in development. Stay tuned for
            exciting new releases!
          </p>
        </div>
      </div>
    </motion.div>
  </section>
);

/* ---------- Footer ---------- */
const Footer = () => (
  <footer data-testid="footer" className="relative border-t border-white/10 px-6 py-12">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#00F0FF] to-[#8A2BE2]">
          <Brain className="h-4 w-4 text-[#030305]" strokeWidth={2.4} />
        </div>
        <span className="font-display text-sm font-bold text-white">
          MSK<span className="text-gradient">HyperAI</span>
        </span>
      </div>
      <p className="text-sm text-white/50">
        Built by MSK HyperAI •{" "}
        <a
          href="https://aidoctor.study/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/70 transition-colors hover:text-[#00F0FF]"
        >
          aidoctor.study
        </a>
      </p>
      <p className="text-xs text-white/40">© 2026 MSK HyperAI. All rights reserved.</p>
    </div>
  </footer>
);

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#030305]" data-testid="app-root">
      <Orbs />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <ToolsSection />
        <ComingSoon />
        <Footer />
      </div>
    </div>
  );
}

export default App;
