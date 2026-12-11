import {
  ArrowSquareOut,
  Eye,
  GithubLogo,
} from '@phosphor-icons/react';

function StatusBadge({ status }) {
  const styles =
    status === 'Completed'
      ? 'bg-emerald-100 text-emerald-900 border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-200 dark:border-emerald-800'
      : status === 'In Progress'
      ? 'bg-amber-100 text-amber-900 border-amber-200 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-800'
      : 'bg-[var(--bg-surface-alt)] text-[var(--text-primary)] border-[var(--border-subtle)]';

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide ${styles}`}
    >
      {status}
    </span>
  );
}

function ProjectPreviewFallback({ projectId }) {
  // Minimal wireframe UI previews until real screenshots are added in src/assets/projects/
  if (projectId === 'school-enrollment') {
    return (
      <div className="flex h-full w-full flex-col bg-[#1F242D] p-2.5 text-white">
        <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
          <span className="text-[9px] font-semibold text-white/80">
            EnrollmentForm.vb
          </span>
          <div className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-2">
          <div className="space-y-1.5 rounded bg-white/5 p-1.5">
            <div className="h-1.5 w-full rounded bg-white/25" />
            <div className="h-1.5 w-4/5 rounded bg-white/15" />
            <div className="h-1.5 w-3/4 rounded bg-white/15" />
          </div>
          <div className="col-span-2 space-y-1.5 rounded bg-white/10 p-1.5">
            <div className="h-2 w-1/2 rounded bg-sky-400/50" />
            <div className="h-1.5 w-full rounded bg-white/20" />
            <div className="h-1.5 w-5/6 rounded bg-white/20" />
            <div className="mt-2 flex gap-1">
              <div className="h-3 w-10 rounded bg-sky-500/70" />
              <div className="h-3 w-10 rounded bg-white/20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col bg-[#1D222B] p-2.5">
      <div className="mb-2 flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
      </div>
      <div className="flex-1 rounded-md bg-[#FAF9F6] p-2">
        <div className="mb-1.5 flex items-center justify-between">
          <div className="h-2 w-14 rounded bg-[#1C1C1C]/80" />
          <div className="h-2 w-6 rounded bg-[#E2DDD3]" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-8 rounded bg-[#EAE5DB]" />
          <div className="h-8 rounded bg-[#EAE5DB]" />
          <div className="h-8 rounded bg-[#222222]/15" />
        </div>
        <div className="mt-1.5 space-y-1">
          <div className="h-1.5 w-full rounded bg-[#E2DDD3]" />
          <div className="h-1.5 w-4/5 rounded bg-[#EAE5DB]" />
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, onSelect }) {
  return (
    <article className="wireframe-card-hover flex h-full flex-col overflow-hidden p-3.5">
      {/* Preview Frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        ) : (
          <ProjectPreviewFallback projectId={project.id} />
        )}

        <div className="absolute left-2.5 top-2.5">
          <StatusBadge status={project.status} />
        </div>
      </div>

      {/* Content */}
      <div className="mt-3.5 flex flex-1 flex-col">
        <h3 className="text-sm font-bold leading-snug text-[var(--text-primary)]">
          {project.title}
        </h3>

        <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
          {project.shortDescription}
        </p>

        {/* Tech Badges */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] transition-opacity hover:opacity-75"
          >
            <Eye size={15} weight="regular" />
            <span>View Details</span>
          </button>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repository"
                className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]"
              >
                <GithubLogo size={14} weight="fill" />
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                title="Live Demo"
                className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]"
              >
                <ArrowSquareOut size={14} weight="bold" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}