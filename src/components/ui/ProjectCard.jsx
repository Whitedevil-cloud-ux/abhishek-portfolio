import { motion } from "framer-motion";

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all p-6 flex flex-col"
    >
      <h3 className="text-xl font-semibold">{project.title}</h3>

      <p className="mt-3 text-textSecondary text-sm">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-4">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700"
          >
            {tech}
          </span>
        ))}
      </div>

      <ul className="mt-4 space-y-2 text-sm">
        {project.highlights.map((point, i) => (
          <li key={i} className="text-textSecondary">
            • {point}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-4 text-sm font-medium">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            className="text-primary hover:underline"
          >
            GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            className="text-primary hover:underline"
          >
            Live Demo
          </a>
        )}
      </div>
    </motion.div>
  );
}
