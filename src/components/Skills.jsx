import { skills } from "../data/skills";
import SkillCard from "./ui/SkillCard";

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-4">Skills</h2>
        <p className="text-textSecondary max-w-xl mb-12">
          Technologies and tools I use to build scalable, performant, and
          maintainable applications.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill.category} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
