
import { motion } from "framer-motion";
import { useEffect } from "react";

const ScrollHero = ({ onProgressUpdate, onPreloadComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onProgressUpdate) onProgressUpdate(100);
      if (onPreloadComplete) onPreloadComplete();
    }, 450);

    return () => clearTimeout(timer);
  }, [onProgressUpdate, onPreloadComplete]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);

    if (el) {
      const navEl = document.querySelector("header");
      const navHeight = navEl ? navEl.offsetHeight : 68;

      const targetY = Math.max(
        0,
        el.getBoundingClientRect().top +
          window.scrollY -
          (navHeight - 1)
      );

      window.scrollTo({
        top: targetY,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="scroll-hero"
      aria-label="ILUMAA introduction"
      className="relative min-h-screen w-full overflow-hidden bg-white"
    >
      {/* PREMIUM ANIMATED BACKGROUND */}

      <div className="absolute inset-0 overflow-hidden">

        {/* Soft Grid */}
        <div
          className="absolute inset-0 opacity-[0.28]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)
            `,
            backgroundSize: "45px 45px",
          }}
        />

        {/* Blue Glow - Left */}
        <motion.div
          animate={{
            x: [0, 80, 0],
            y: [0, 50, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-48 -top-48 h-[600px] w-[600px] rounded-full bg-blue-200/35 blur-[100px]"
        />

        {/* Cyan Glow - Right */}
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute -right-48 top-0 h-[620px] w-[620px] rounded-full bg-cyan-200/30 blur-[110px]"
        />

        {/* Lavender Glow - Top Right */}
        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 55, 0],
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-20 -top-32 h-[430px] w-[430px] rounded-full bg-violet-200/30 blur-[110px]"
        />

        {/* Pink Glow - Left Bottom */}
        <motion.div
          animate={{
            x: [0, 65, 0],
            y: [0, -35, 0],
            scale: [1, 1.12, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute -bottom-40 -left-24 h-[450px] w-[450px] rounded-full bg-pink-200/25 blur-[110px]"
        />

        {/* Bottom Sky Blue Glow */}
        <motion.div
          animate={{
            x: [0, 70, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute -bottom-56 left-[30%] h-[520px] w-[520px] rounded-full bg-sky-200/25 blur-[100px]"
        />

        {/* CENTRAL DIGITAL ORBIT */}

        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 sm:h-[650px] sm:w-[650px]">

          {/* Outer Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 rounded-full border border-blue-300/40"
          />

          {/* Second Ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-[55px] rounded-full border border-cyan-300/45 border-dashed"
          />

          {/* Third Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-[115px] rounded-full border border-violet-300/30"
          />

          {/* Soft Center Glow */}
          <motion.div
            animate={{
              scale: [0.9, 1.08, 0.9],
              opacity: [0.25, 0.4, 0.25],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-blue-300/35 via-violet-200/30 to-cyan-300/35 blur-3xl"
          />

          {/* Orbiting Dot 1 */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0"
          >
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-blue-500 shadow-[0_0_25px_rgba(59,130,246,0.7)]" />
          </motion.div>

          {/* Orbiting Dot 2 */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              duration: 13,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-[55px]"
          >
            <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-cyan-400 shadow-[0_0_22px_rgba(34,211,238,0.7)]" />
          </motion.div>

          {/* Orbiting Dot 3 */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 17,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-[115px]"
          >
            <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-violet-500 shadow-[0_0_18px_rgba(139,92,246,0.65)]" />
          </motion.div>
        </div>

        {/* FLOATING PARTICLES */}

        <motion.span
          animate={{
            y: [0, -35, 0],
            x: [0, 15, 0],
            opacity: [0.2, 0.7, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[13%] top-[30%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_18px_rgba(59,130,246,0.7)]"
        />

        <motion.span
          animate={{
            y: [0, 30, 0],
            x: [0, -18, 0],
            opacity: [0.2, 0.65, 0.2],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute right-[15%] top-[32%] h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.7)]"
        />

        <motion.span
          animate={{
            y: [0, -25, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute left-[22%] bottom-[25%] h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.7)]"
        />

        <motion.span
          animate={{
            y: [0, 25, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
          className="absolute right-[25%] bottom-[22%] h-2 w-2 rounded-full bg-pink-400 shadow-[0_0_18px_rgba(236,72,153,0.55)]"
        />

        {/* Tiny Floating Particles */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.15, 0.5, 0.15],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className="absolute left-[35%] top-[20%] h-1.5 w-1.5 rounded-full bg-slate-400"
        />

        <motion.div
          animate={{
            y: [0, 20, 0],
            opacity: [0.15, 0.5, 0.15],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            delay: 1,
          }}
          className="absolute right-[35%] top-[22%] h-1.5 w-1.5 rounded-full bg-sky-400"
        />

        {/* Additional Violet Particle */}
        <motion.div
          animate={{
            y: [0, -18, 0],
            opacity: [0.15, 0.5, 0.15],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: 1.5,
          }}
          className="absolute right-[10%] top-[60%] h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_15px_rgba(167,139,250,0.6)]"
        />

      </div>

      {/* HERO CONTENT */}

      <div className="relative z-10 flex min-h-screen w-full items-center justify-center px-6 pb-20 pt-28 sm:px-8 sm:pb-24 lg:px-12">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex max-w-4xl flex-col items-center text-center"
          >

            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-600 shadow-sm backdrop-blur-md sm:text-xs"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500" />

              Technology &bull; AI &bull; Human Intelligence
            </motion.p>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:text-[64px]"
            >
              Offering Technology That Enables{" "}
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent">
                Business Growth.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 max-w-2xl text-base font-medium leading-7 text-slate-600 sm:text-lg sm:leading-8"
            >
              Building Scalable Digital Platforms
              <br className="hidden sm:inline" /> with Human-Centered Innovation
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <button
                type="button"
                onClick={() => scrollToSection("connect")}
                className="group inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 px-7 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-[0_10px_30px_rgba(37,99,235,0.22)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(37,99,235,0.3)]"
              >
                Start Your Digital Journey

                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("projects")}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-slate-300 bg-white/80 px-7 py-3 text-xs font-bold uppercase tracking-[0.12em] text-slate-700 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
              >
                Explore Our Solutions
              </button>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-white via-white/60 to-transparent" />

      {/* Divider */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-gradient-to-r from-transparent via-blue-300/50 to-transparent" />

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-slate-400">
          Scroll
        </span>

        <div className="h-8 w-px bg-gradient-to-b from-blue-400 to-transparent" />
      </motion.div>

    </section>
  );
};

export default ScrollHero;
