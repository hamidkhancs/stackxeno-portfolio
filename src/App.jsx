import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="relative">

      {/* Background Glow */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-cyan-500/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-purple-500/10 blur-[150px] rounded-full" />
      </div>

      <Navbar />

      <section id="home" className="h-screen flex items-center justify-center">
        <Hero />
      </section>

      <section id="about" className="h-screen flex items-center justify-center">
        <About />
      </section>

      <section id="projects" className="h-screen flex items-center justify-center">
        <Projects />
      </section>

      <section id="contact" className="h-screen flex items-center justify-center">
        <Contact />
      </section>

    </div>
  );
}