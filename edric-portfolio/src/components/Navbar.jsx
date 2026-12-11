import { useState } from 'react';
import {
  DownloadSimple,
  List,
  Moon,
  Sun,
  X,
} from '@phosphor-icons/react';
import { NAV_LINKS, SITE_INFO } from '../data/portfolio';

export default function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onDownloadCv,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md transition-colors duration-200">
      <nav
        aria-label="Primary Navigation"
        className="section-container flex h-16 items-center justify-between gap-4"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-primary)] rounded-md"
        >
          <span className="text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
            {SITE_INFO.initials}
          </span>
          <span className="text-xs font-bold tracking-[0.06em] text-[var(--text-primary)] sm:text-sm">
            {SITE_INFO.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-5 lg:flex xl:gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-[11px] font-semibold tracking-[0.08em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-[var(--text-primary)] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onDownloadCv}
            className="btn-secondary rounded-lg px-3.5 py-2 text-xs font-medium"
          >
            <span>Download CV</span>
            <DownloadSimple size={15} weight="regular" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-alt)]"
          >
            {theme === 'dark' ? (
              <Sun size={17} weight="fill" />
            ) : (
              <Moon size={17} weight="fill" />
            )}
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            {theme === 'dark' ? (
              <Sun size={17} weight="fill" />
            ) : (
              <Moon size={17} weight="fill" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
          >
            {mobileMenuOpen ? <X size={18} /> : <List size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:hidden">
          <div className="section-container py-4">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.id);
                      }}
                      className={`block rounded-lg px-3 py-2.5 text-xs font-semibold tracking-[0.08em] transition-colors ${
                        isActive
                          ? 'bg-[var(--bg-surface-alt)] text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-alt)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onDownloadCv();
                }}
                className="btn-primary w-full text-xs"
              >
                <span>Download CV</span>
                <DownloadSimple size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}