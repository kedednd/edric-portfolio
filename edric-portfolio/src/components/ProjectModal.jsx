import { useEffect } from 'react';
import {
  ArrowSquareOut,
  Check,
  GithubLogo,
  X,
} from '@phosphor-icons/react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="wireframe-card relative max-h-[90vh] w-full max-w-xl overflow-y-auto p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                {project.category}
              </span>
              <span className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--text-primary)]">
                Status: {project.status}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-2.5 text-xl font-bold text-[var(--text-primary)]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]"
          >
            <X size={16} weight="bold" />
          </button>
        </div>

        {/* Optional Screenshot */}
        {project.image && (
          <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)]">
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              className="max-h-60 w-full object-cover"
            />
          </div>
        )}

        {/* Full Description */}
        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.fullDescription}
        </p>

        {/* Key Features */}
        {project.features?.length > 0 && (
          <div className="mt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Key Implementation Highlights
            </h4>
            <ul className="mt-2.5 space-y-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-xs text-[var(--text-secondary)] sm:text-sm"
                >
                  <Check
                    size={15}
                    weight="bold"
                    className="mt-0.5 shrink-0 text-[var(--text-primary)]"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack */}
        <div className="mt-5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
            Technologies Used
          </h4>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs"
            >
              <GithubLogo size={16} weight="fill" />
              <span>GitHub Repository</span>
            </a>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs"
            >
              <span>Live Demo</span>
              <ArrowSquareOut size={15} weight="bold" />
            </a>
          ) : (
            <span className="text-xs text-[var(--text-secondary)]">
              Live demo not yet deployed
            </span>
          )}
        </div>
      </div>
    </div>
  );
}