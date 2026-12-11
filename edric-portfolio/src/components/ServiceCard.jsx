import { Code, Database, Desktop, Wrench } from '@phosphor-icons/react';

const ICON_MAP = {
  Code,
  Database,
  Desktop,
  Wrench,
};

export default function ServiceCard({ service }) {
  const IconComponent = ICON_MAP[service.icon] || Code;

  return (
    <div className="wireframe-card-hover flex h-full flex-col items-center p-4 text-center">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-primary)]">
        <IconComponent size={20} weight="regular" />
      </div>

      <h3 className="mt-3 text-xs font-bold text-[var(--text-primary)] sm:text-[13px]">
        {service.title}
      </h3>

      <p className="mt-1 text-[11px] font-medium text-[var(--text-secondary)]">
        {service.summary}
      </p>

      <ul className="mt-2.5 space-y-1 border-t border-[var(--border-subtle)]/80 pt-2.5 text-[11px] text-[var(--text-secondary)]">
        {service.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );
}