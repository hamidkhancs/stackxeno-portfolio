import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50"
    >
      {/* CENTERED GLASS CONTAINER */}
      <div className="max-w-6xl mx-auto mt-4 px-4">

        <div className="flex justify-between items-center px-6 py-3
          bg-white/5 backdrop-blur-xl border border-white/10 rounded-full
          shadow-lg shadow-black/20">

          {/* LOGO */}
          <div className="font-bold text-white tracking-wide">
            Stack<span className="text-cyan-400">Xeno</span>
          </div>

          {/* NAV LINKS */}
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">

            <a href="#home" className="hover:text-cyan-400 transition">
              Home
            </a>

            <a href="#about" className="hover:text-cyan-400 transition">
              About
            </a>

            <a href="#projects" className="hover:text-cyan-400 transition">
              Projects
            </a>

            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>

          </nav>

          {/* CTA BUTTON */}
          <a
            href="#contact"
            className="hidden md:block px-5 py-2 rounded-full bg-cyan-500 text-black font-medium
            hover:scale-105 hover:bg-cyan-400 transition"
          >
            Hire Me
          </a>

        </div>

      </div>
    </motion.header>
  );
}