import { motion } from "framer-motion";

export default function SkillCard({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
    >
      <h3 className="font-semibold mb-3">{skill.category}</h3>
      <div className="flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <span
            key={item}
            className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-700"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
