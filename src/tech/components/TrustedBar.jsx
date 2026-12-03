
import React from "react";
import { motion } from "framer-motion";

const TrustedBar = () => {
  return (
    <motion.section
      initial="rest"
      whileHover="hover"
      className="group relative w-full overflow-hidden bg-[#eff6ff]"
    >
      {/* Permanent Light Blue Background */}
      <motion.div
        variants={{
          rest: { backgroundColor: "#eff6ff" },
          hover: { backgroundColor: "#dbeafe" },
        }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="absolute inset-0"
      />

      {/* Animated Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Blue Glow */}
        <motion.div
          animate={{
            x: [0, 60, 0],
            scale: [1, 1.2, 1],
            opacity: [0.25, 0.5, 0.25],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-20 top-0 h-44 w-80 rounded-full bg-blue-300/50 blur-[75px]"
        />

        {/* Cyan Glow */}
        <motion.div
          animate={{
            x: [0, -60, 0],
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.45, 0.2],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-20 top-0 h-44 w-80 rounded-full bg-cyan-300/40 blur-[75px]"
        />

        {/* Lavender Glow */}
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            opacity: [0.12, 0.3, 0.12],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-0 h-36 w-72 -translate-x-1/2 rounded-full bg-violet-300/30 blur-[75px]"
        />

        {/* Subtle Grid */}
        <div
          className="absolute inset-0 opacity-[0.25]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(100,116,139,0.12) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(100,116,139,0.12) 1px, transparent 1px)
            `,
            backgroundSize: "35px 35px",
          }}
        />

        {/* Floating Particles */}
        <motion.span
          animate={{
            y: [0, -14, 0],
            opacity: [0.3, 0.9, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[12%] top-1/2 h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.7)]"
        />

        <motion.span
          animate={{
            y: [0, 14, 0],
            opacity: [0.3, 0.9, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[15%] top-1/2 h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.7)]"
        />

        <motion.span
          animate={{
            scale: [1, 1.6, 1],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[30%] top-[25%] h-1.5 w-1.5 rounded-full bg-violet-500"
        />

        <motion.span
          animate={{
            scale: [1, 1.6, 1],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[32%] bottom-[25%] h-1.5 w-1.5 rounded-full bg-sky-500"
        />
      </div>

      {/* Main Trusted Bar */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        variants={{
          rest: {
            borderColor: "rgba(100,116,139,0.22)",
            boxShadow: "0 4px 20px rgba(59,130,246,0.07)",
            y: 0,
          },
          hover: {
            borderColor: "rgba(30,41,59,0.45)",
            boxShadow: "0 10px 30px rgba(59,130,246,0.16)",
            y: -2,
          },
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="trusted-bar relative z-10 w-full border-y px-4 py-6 text-center backdrop-blur-md sm:py-7"
      >
        {/* Text */}
        <motion.p
          variants={{
            rest: { color: "#475569" },
            hover: { color: "#1e3a8a" },
          }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-5xl text-xs font-semibold leading-6 tracking-wide sm:text-sm sm:leading-7"
        >
          Empowering startups, enterprises, and institutions with scalable
          technology solutions built for the future.
        </motion.p>

        {/* Bottom Accent Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          variants={{
            rest: { opacity: 0.8, scaleX: 1 },
            hover: { opacity: 1, scaleX: 1.5 },
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute bottom-0 left-1/2 h-[2px] w-28 -translate-x-1/2 bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-500"
        />
      </motion.div>
    </motion.section>
  );
};

export default TrustedBar;
