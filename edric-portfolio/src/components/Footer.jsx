import {
  EnvelopeSimple,
  GithubLogo,
  LinkedinLogo,
} from '@phosphor-icons/react';
import { NAV_LINKS, SITE_INFO } from '../data/portfolio';

export default function Footer() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="mt-16 rounded-t-3xl bg-[#1A1A19] text-[#F4F1EA] dark:border-t dark:border-[#4b4a45] dark:bg-[#222220]">
      <div className="section-container py-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          {/* Brand Summary */}
          <div>
            <p className="text-sm font-extrabold tracking-wide text-white">
              {SITE_INFO.name}
            </p>
            <p className="mt-1 text-xs text-[#B3AFA6]">{SITE_INFO.title}</p>
            <p className="text-xs text-[#8A867E]">{SITE_INFO.educationShort}</p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="text-xs capitalize text-[#B3AFA6] transition-colors hover:text-white"
                  >
                    {link.label.toLowerCase()}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials & Copyright */}
          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            <div className="flex items-center gap-2.5">
              <a
                href={SITE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#3a3a36] text-[#B3AFA6] transition-colors hover:border-[#F4F1EA] hover:text-white"
              >
                <GithubLogo size={15} />
              </a>
              <a
                href={SITE_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#3a3a36] text-[#B3AFA6] transition-colors hover:border-[#F4F1EA] hover:text-white"
              >
                <LinkedinLogo size={15} />
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                aria-label="Email"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#3a3a36] text-[#B3AFA6] transition-colors hover:border-[#F4F1EA] hover:text-white"
              >
                <EnvelopeSimple size={15} />
              </a>
            </div>

            <p className="text-[11px] text-[#8A867E]">{SITE_INFO.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}