export default function ContactPage() {
    return (
      <div className="pt-32 px-6 max-w-4xl mx-auto">
  
        <h1 className="text-4xl font-bold text-center">
          Let’s Work Together
        </h1>
  
        <p className="text-gray-400 text-center mt-3">
          Available for freelance & remote opportunities
        </p>
  
        <div className="mt-10 bg-white/5 p-8 rounded-xl border border-white/10">
  
          <form className="flex flex-col gap-4">
            <input className="p-3 bg-black border" placeholder="Your Name" />
            <input className="p-3 bg-black border" placeholder="Your Email" />
            <textarea className="p-3 bg-black border h-32" placeholder="Your Message" />
  
            <button className="bg-cyan-500 py-3 rounded">
              Send Message
            </button>
          </form>
  
        </div>
  
        {/* CTA */}
        <div className="text-center mt-10">
          <a
            href="https://wa.me/923001234567"
            className="text-green-400 text-lg"
          >
            Chat on WhatsApp →
          </a>
        </div>
  
      </div>
    );
  }