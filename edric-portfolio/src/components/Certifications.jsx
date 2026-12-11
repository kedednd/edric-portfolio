import {
  ArrowSquareOut,
  Certificate,
  Code,
  Database,
  Plus,
  TerminalWindow,
} from '@phosphor-icons/react';
import { CERTIFICATIONS } from '../data/certifications';

const CERT_ICONS = {
  Code,
  Database,
  TerminalWindow,
  Certificate,
};

export default function Certifications() {
  return (
    <section
      aria-labelledby="certifications-heading"
      className="border-t border-[var(--border-subtle)]/70 py-10 sm:py-12"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 id="certifications-heading" className="section-eyebrow">
            CERTIFICATIONS &amp; ACHIEVEMENTS
          </h2>
          <p className="text-[11px] text-[var(--text-secondary)]">
            Verified credentials will be linked here as they are completed.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {CERTIFICATIONS.map((cert) => {
            const IconComp = CERT_ICONS[cert.icon] || Certificate;
            return (
              <div
                key={cert.id}
                className="wireframe-card-hover flex flex-col justify-between p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] text-[var(--text-primary)]">
                    <IconComp size={18} weight="regular" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 truncate text-[11px] text-[var(--text-secondary)]">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)]/80 pt-2.5">
                  <span className="text-[10px] font-medium text-[var(--text-secondary)]">
                    {cert.date}
                  </span>

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--text-primary)] hover:underline"
                    >
                      <span>View</span>
                      <ArrowSquareOut size={12} />
                    </a>
                  ) : (
                    <span className="rounded bg-[var(--bg-surface-alt)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                      {cert.status}
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {/* Wireframe "More Coming Soon..." Card */}
          <div className="flex min-h-[104px] items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 p-4 text-xs font-medium text-[var(--text-secondary)]">
            <Plus size={16} weight="bold" />
            <span>More Coming Soon...</span>
          </div>
        </div>
      </div>
    </section>
  );
}