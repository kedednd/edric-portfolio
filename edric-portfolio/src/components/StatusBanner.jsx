import { CheckCircle, Info, X } from '@phosphor-icons/react';

export default function StatusBanner({ status, onDismiss }) {
  if (!status) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-4 right-4 z-50 mx-auto max-w-md sm:left-6 sm:right-auto"
    >
      <div className="wireframe-card flex items-start gap-3 p-3.5 shadow-card-hover">
        {status.type === 'success' ? (
          <CheckCircle
            size={18}
            weight="fill"
            className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
          />
        ) : (
          <Info
            size={18}
            weight="fill"
            className="mt-0.5 shrink-0 text-[var(--text-primary)]"
          />
        )}

        <p className="flex-1 text-xs leading-relaxed text-[var(--text-primary)]">
          {status.message}
        </p>

        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <X size={15} weight="bold" />
        </button>
      </div>
    </div>
  );
}