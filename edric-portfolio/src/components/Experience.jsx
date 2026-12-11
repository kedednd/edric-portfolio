import {
  ArrowRight,
  CheckSquare,
  Code,
  Desktop,
} from '@phosphor-icons/react';
import laptopImg from '../assets/illustrations/laptop.png';
import { EXPERIENCE_COLUMNS } from '../data/portfolio';

const COLUMN_ICONS = {
  Code,
  Desktop,
};

export default function Experience() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="experience"
      className="border-t border-[var(--border-subtle)]/70 py-12 sm:py-16"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Intro Column */}
          <div className="lg:col-span-4">
            <p className="section-eyebrow">MY EXPERIENCE</p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[26px]">
              Web &amp; Software Development
            </h2>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              Building modern web applications and powerful desktop solutions
              through hands-on academic and personal projects.
            </p>

            <button
              type="button"
              onClick={scrollToProjects}
              className="btn-primary mt-5 text-xs"
            >
              <span>View My Projects</span>
              <ArrowRight size={15} weight="bold" />
            </button>
          </div>

          {/* Center Two Development Columns */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5">
            {EXPERIENCE_COLUMNS.map((col) => {
              const IconComp = COLUMN_ICONS[col.icon] || Code;
              return (
                <div key={col.id} className="space-y-3">
                  <div className="flex items-center gap-2 text-[var(--text-primary)]">
                    <IconComp size={20} weight="regular" />
                    <h3 className="text-sm font-bold">{col.title}</h3>
                  </div>

                  <ul className="space-y-2">
                    {col.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                      >
                        <CheckSquare
                          size={15}
                          weight="regular"
                          className="shrink-0 text-[var(--text-primary)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Right Real Laptop Image */}
          <div className="flex justify-center lg:col-span-3 lg:justify-end">
            <div className="relative flex h-44 w-44 items-center justify-center rounded-full bg-[var(--bg-surface-alt)]/70 p-3 sm:h-48 sm:w-48">
              <img
                src={laptopImg}
                alt="Developer laptop"
                loading="lazy"
                className="h-auto max-h-40 w-full object-contain drop-shadow-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}