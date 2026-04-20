import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(""); // success | error

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        "service_hoa0kow",
        "template_27tmfnl",
        form.current,
        "jqj4lf6bdtVRW4-GE"
      )
      .then(() => {
        setLoading(false);
        setStatus("success");
        form.current.reset();
      })
      .catch(() => {
        setLoading(false);
        setStatus("error");
      });
  };

  return (
    <div className="h-screen flex items-center justify-center px-6">

      <div className="max-w-xl w-full text-center">

        <h2 className="text-4xl font-semibold">Contact Me</h2>

        <p className="text-gray-400 mt-3">
          Let's build something amazing together
        </p>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="mt-10 flex flex-col gap-4"
        >

          <input
            name="name"
            className="p-3 bg-black border border-white/20 rounded focus:border-cyan-400 outline-none"
            placeholder="Your Name"
            required
          />

          <input
            name="email"
            className="p-3 bg-black border border-white/20 rounded focus:border-cyan-400 outline-none"
            placeholder="Your Email"
            required
          />

          <textarea
            name="message"
            className="p-3 bg-black border border-white/20 rounded h-32 focus:border-cyan-400 outline-none"
            placeholder="Your Message"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-cyan-500 py-3 rounded font-medium
            hover:bg-cyan-400 hover:scale-105 transition
            disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>

        {status === "success" && (
          <p className="text-green-400 mt-4">
            Message sent successfully ✔
          </p>
        )}

        {status === "error" && (
          <p className="text-red-400 mt-4">
            Failed to send message. Try again.
          </p>
        )}

        <a
          href="https://wa.me/923149290853"
          className="text-green-400 mt-6 block hover:text-green-300 transition"
        >
          Or contact on WhatsApp →
        </a>

      </div>

    </div>
  );
}