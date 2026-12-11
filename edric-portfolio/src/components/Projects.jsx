import { useMemo, useState } from 'react';
import { ArrowRight } from '@phosphor-icons/react';
import { PROJECTS } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const CATEGORIES = ['All', 'Web Development', 'Software Development'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleViewAllClick = () => {
    setSelectedCategory('All');
    setShowFilters((prev) => !prev);
  };

  return (
    <section id="projects" className="py-12 sm:py-16">
      <div className="section-container">
        {/* Section Header Row */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="section-eyebrow">FEATURED WORK</h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              Selected projects showcasing my development skills and creativity.
            </p>
          </div>

          <button
            type="button"
            onClick={handleViewAllClick}
            className="inline-flex items-center gap-1.5 self-start text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-primary)] transition-opacity hover:opacity-70 sm:self-auto"
          >
            <span>{showFilters ? 'HIDE FILTERS' : 'VIEW ALL PROJECTS'}</span>
            <ArrowRight size={14} weight="bold" />
          </button>
        </div>

        {/* Interactive Category Filter Row (Activated by View All Projects) */}
        {showFilters && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* 4-Column Project Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}