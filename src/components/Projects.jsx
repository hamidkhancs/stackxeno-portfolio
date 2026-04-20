const projects = [
    "E-Commerce UI",
    "Admin Dashboard",
    "SaaS Landing Page",
    "Movie App",
    "Finance Tracker",
    "Portfolio System"
  ];
  
  export default function Projects() {
    return (
      <div className="text-center max-w-5xl px-6">
  
        <h2 className="text-4xl font-semibold mb-10">Projects</h2>
  
        <div className="grid md:grid-cols-3 gap-6">
  
          {projects.map((p, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-white/5 border border-white/10
              hover:scale-105 transition"
            >
              {p}
            </div>
          ))}
  
        </div>
  
      </div>
    );
  }