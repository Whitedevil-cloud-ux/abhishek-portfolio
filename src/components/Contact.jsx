import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold"
        >
          Let’s Connect
        </motion.h2>

        <p className="mt-4 text-textSecondary max-w-xl mx-auto">
          Interested in collaborating or discussing opportunities? Feel free to
          reach out.
        </p>

        <div className="mt-8 flex justify-center gap-6 font-medium">
          <a
            href="mailto:abhishekchoudhary38808@gmail.com"
            className="text-primary hover:underline"
          >
            Email
          </a>
          <a
            href="https://github.com/Whitedevil-cloud-ux"
            target="_blank"
            className="text-primary hover:underline"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/abhishek-choudhary-1518b7191/"
            target="_blank"
            className="text-primary hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
