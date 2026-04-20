import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {

  // 🔥 Smooth typing (only name)
  const fullName = "Hamid Khan";
  const [name, setName] = useState("");

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setName(fullName.slice(0, i + 1));
      i++;

      if (i === fullName.length) {
        clearInterval(interval);
      }
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen flex items-center justify-center relative overflow-hidden px-6">

      {/* 🌌 CINEMATIC BACKGROUND (FIXED BOX ISSUE) */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        {/* Base Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#050505] to-black" />

        {/* Top Glow */}
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-cyan-500/10 blur-[200px] rounded-full" />

        {/* Right Glow */}
        <div className="absolute top-1/3 right-[-250px] w-[700px] h-[700px] bg-purple-500/10 blur-[220px] rounded-full" />

        {/* Left Glow */}
        <div className="absolute bottom-[-250px] left-[-250px] w-[700px] h-[700px] bg-blue-500/10 blur-[220px] rounded-full" />

        {/* Subtle Noise Texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      </div>

      {/* FLOATING ELEMENTS */}
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-20 left-20 w-3 h-3 bg-cyan-400 rounded-full blur-sm"
      />

      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-32 right-32 w-2 h-2 bg-white rounded-full blur-sm"
      />

      {/* CONTENT */}
      <div className="text-center z-10 max-w-3xl">

        {/* NAME */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-semibold tracking-tight"
        >
          Hi, I'm{" "}
          <span className="text-cyan-400">
            {name}
            <span className="animate-pulse">|</span>
          </span>
        </motion.h1>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-gray-400 mt-6 text-lg leading-relaxed"
        >
          Frontend Developer specializing in React & Tailwind CSS, WordPress,
          and eCommerce solutions. I build fast, modern and scalable web experiences.
        </motion.p>

        {/* SKILLS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mt-6 text-sm text-gray-300"
        >
          <span className="px-3 py-1 border border-white/10 rounded-full">React JS</span>
          <span className="px-3 py-1 border border-white/10 rounded-full">Tailwind CSS</span>
          <span className="px-3 py-1 border border-white/10 rounded-full">WordPress</span>
          <span className="px-3 py-1 border border-white/10 rounded-full">E-commerce</span>
          <span className="px-3 py-1 border border-white/10 rounded-full">UI/UX</span>
        </motion.div>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex gap-5 justify-center mt-10"
        >

          <a
            href="#projects"
            className="px-7 py-3 bg-white text-black rounded-full font-medium
            hover:scale-110 hover:shadow-lg hover:shadow-cyan-400/30
            transition-all duration-300"
          >
            View My Work
          </a>

          <a
            href="#contact"
            className="px-7 py-3 border border-white/20 rounded-full font-medium
            hover:bg-white/10 hover:border-cyan-400 hover:text-cyan-400
            transition-all duration-300"
          >
            Hire Me
          </a>

        </motion.div>

      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 text-gray-500 text-sm"
      >
        Scroll Down ↓
      </motion.div>

    </div>
  );
}