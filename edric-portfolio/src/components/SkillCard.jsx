import {
  AppWindow,
  ArrowsClockwise,
  Atom,
  Bug,
  CloudCheck,
  Code,
  Compass,
  Cpu,
  Database,
  Desktop,
  Devices,
  FileCss,
  FileHtml,
  FileJs,
  GitBranch,
  GithubLogo,
  Globe,
  HardDrives,
  Layout,
  Lightning,
  Robot,
  Sparkle,
  Table,
  TerminalWindow,
  Wrench,
} from '@phosphor-icons/react';

const ICON_MAP = {
  AppWindow,
  ArrowsClockwise,
  Atom,
  Bug,
  CloudCheck,
  Code,
  CodeBlock: Code,
  Compass,
  Cpu,
  Database,
  Desktop,
  Devices,
  FileCss,
  FileHtml,
  FileJs,
  GitBranch,
  GithubLogo,
  Globe,
  HardDrives,
  Layout,
  Lightning,
  Robot,
  Sparkle,
  Table,
  TerminalWindow,
  Wrench,
};

export default function SkillCard({ category }) {
  const CategoryIcon = ICON_MAP[category.icon] || Code;

  return (
    <div className="wireframe-card-hover flex h-full flex-col p-5">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-primary)]">
          <CategoryIcon size={18} weight="regular" />
        </div>
        <h3 className="text-sm font-bold text-[var(--text-primary)]">
          {category.title}
        </h3>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {category.skills.map((skill) => {
          const SkillIcon = ICON_MAP[skill.icon] || Code;
          return (
            <span
              key={skill.name}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)]/75 px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)]"
            >
              <SkillIcon
                size={14}
                weight="regular"
                className="text-[var(--text-secondary)]"
              />
              <span>{skill.name}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}