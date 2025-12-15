import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-24">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.15]">
            Full-Stack Developer <br />
            building <span className="text-primary">scalable</span>,{" "}
            <span className="text-primary">real-time</span> &{" "}
            <span className="text-primary">AI-powered</span> apps
          </h1>

          <p className="mt-6 text-textSecondary max-w-md">
            I specialize in MERN stack, real-time systems, and modern AI workflows
            like Retrieval-Augmented Generation.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-primary text-white font-medium hover:opacity-90 transition"
            >
              View Projects
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              className="px-6 py-3 rounded-lg border border-gray-300 font-medium hover:border-primary transition"
            >
              GitHub
            </a>
          </div>
        </motion.div>

        {/* RIGHT – Minimal Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 blur-3xl rounded-full" />
          <div className="relative bg-white rounded-2xl shadow-lg p-8 border border-gray-200 transition-transform duration-300 hover:-translate-y-1">
            <p className="text-sm text-textSecondary">
              Currently focused on:
            </p>
            <ul className="mt-4 space-y-2 font-medium">
              <li>• Real-time collaboration systems</li>
              <li>• AI-powered web applications</li>
              <li>• Scalable backend architecture</li>
            </ul>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
