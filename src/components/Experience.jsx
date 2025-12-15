import { experience } from "../data/experience";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-4">Experience</h2>
        <p className="text-textSecondary max-w-xl mb-12">
          Practical experience working on real-world web applications and
          production codebases.
        </p>

        {experience.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <h3 className="text-xl font-semibold">
                {exp.role} — {exp.company}
              </h3>
              <span className="text-sm text-textSecondary mt-2 md:mt-0">
                {exp.period}
              </span>
            </div>

            <ul className="mt-4 space-y-2 text-sm">
              {exp.points.map((point, i) => (
                <li key={i} className="text-textSecondary">
                  • {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
