import { useEffect, useState } from 'react';
import { ArrowUp } from '@phosphor-icons/react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-card-hover transition-transform duration-200 hover:-translate-y-0.5"
    >
      <ArrowUp size={18} weight="bold" />
    </button>
  );
}