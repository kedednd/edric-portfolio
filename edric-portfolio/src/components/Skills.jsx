import { SKILL_CATEGORIES } from '../data/skills';
import SkillCard from './SkillCard';

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-[var(--border-subtle)]/70 py-12 sm:py-16"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="section-eyebrow">SKILLS &amp; TECHNOLOGIES</p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[26px]">
              Technical Stack
            </h2>
          </div>
          <p className="max-w-md text-xs text-[var(--text-secondary)] sm:text-right sm:text-sm">
            Technologies and tools I actively use to build responsive web apps
            and desktop systems.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <SkillCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}