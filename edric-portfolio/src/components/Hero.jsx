import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Code,
  DownloadSimple,
  EnvelopeSimple,
  GithubLogo,
  Globe,
  LinkedinLogo,
  MapPin,
} from '@phosphor-icons/react';
import edricCharacter from '../assets/illustrations/edric-character.png';
import petRobot from '../assets/illustrations/pet-robot.png';
import { SITE_INFO } from '../data/portfolio';
import TechSolarSystem from './TechSolarSystem';

const ORBI_MESSAGES = [
  "Hey there! I'm Orbi, your little AI companion. I'm always happy to see you!",
  'Fun fact: Edric builds fast, responsive web apps with React & Vite!',
  'Need a Web or Software Developer? Scroll down to check his Featured Work!',
  "Beep boop! Click me anytime if you want a quick hello!",
];

export default function Hero({ onDownloadCv }) {
  const [msgIndex, setMsgIndex] = useState(0);
  const [showClickBubble, setShowClickBubble] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);

  useEffect(() => {
    if (!showClickBubble) return;
    const timer = setTimeout(() => setShowClickBubble(false), 3600);
    return () => clearTimeout(timer);
  }, [showClickBubble, msgIndex]);

  useEffect(() => {
    if (!isSpinning) return;
    const timer = setTimeout(() => setIsSpinning(false), 680);
    return () => clearTimeout(timer);
  }, [isSpinning]);

  const handleOrbiClick = () => {
    setMsgIndex((prev) => (prev + 1) % ORBI_MESSAGES.length);
    setShowClickBubble(true);
    setIsSpinning(true);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden border-b border-[var(--border-subtle)]/70 py-10 sm:py-14"
    >
      {/* Left Vertical Rotated Label (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 hidden -translate-y-1/2 xl:block"
      >
        <span className="block -rotate-90 whitespace-nowrap text-[10px] font-medium tracking-[0.28em] text-[var(--text-secondary)]">
          {SITE_INFO.verticalTag}
        </span>
      </div>

      <div className="section-container relative z-10">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* Left Text Column */}
          <div className="lg:col-span-6 xl:pl-6">
            <p className="text-sm font-medium text-[var(--text-secondary)] sm:text-base">
              {SITE_INFO.greeting}
            </p>

            <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px] lg:leading-[1.1]">
              {SITE_INFO.name}
            </h1>

            <p className="mt-3 text-base font-semibold text-[var(--text-primary)] sm:text-lg">
              {SITE_INFO.title}
              <span className="block text-[var(--text-secondary)] sm:inline sm:text-[var(--text-primary)]">
                {' '}
                | {SITE_INFO.educationShort}
              </span>
            </p>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {SITE_INFO.heroDescription}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="btn-primary"
              >
                <span>View My Projects</span>
                <ArrowRight size={16} weight="bold" />
              </button>

              <button
                type="button"
                onClick={onDownloadCv}
                className="btn-secondary"
              >
                <span>Download CV</span>
                <DownloadSimple size={16} />
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-7">
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                Follow me:
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <a
                  href={SITE_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)]"
                >
                  <GithubLogo size={18} weight="fill" />
                </a>
                <a
                  href={SITE_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)]"
                >
                  <LinkedinLogo size={18} weight="fill" />
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  aria-label="Send Email"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--btn-primary-bg)] hover:text-[var(--btn-primary-text)]"
                >
                  <EnvelopeSimple size={18} weight="fill" />
                </a>
              </div>
            </div>
          </div>

          {/* Center-Right: Tech Solar System + Character + Interactive Orbi */}
          <div className="relative mx-auto flex h-[350px] w-full max-w-[440px] items-end justify-center sm:h-[410px] lg:col-span-4 lg:h-[470px]">
            {/* Solar System Orbiting Tech Logos + Stars */}
            <TechSolarSystem />

            {/* Subtle Ambient Studio Glow behind character */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[46%] z-10 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EAE5DB]/60 blur-3xl dark:bg-cyan-400/10 sm:h-64 sm:w-64"
            />

            {/* Your Character (100% inside both rings with smooth bottom fade) */}
            <img
              src={edricCharacter}
              alt="Edric Daugdaug developer character"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.65) 10%, black 22%)',
                maskImage:
                  'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.65) 10%, black 22%)',
              }}
              className="relative z-20 mb-10 h-[270px] w-auto max-w-none object-contain object-bottom drop-shadow-md sm:mb-12 sm:h-[325px] lg:mb-14 lg:h-[370px]"
            />

            {/* Interactive Orbiting + Waving Orbi Pet Robot */}
            <div className="pet-orbit-wrapper group pointer-events-auto absolute top-[52%] left-1/2 -ml-12 sm:-ml-14">
              <div className="pet-hover-body relative flex flex-col items-center">
                {/* Auto Wave Speech Bubble (always mounted & 100% synced to wave) */}
                <div
                  className={`orbi-speech-bubble pointer-events-none absolute -top-[4.25rem] right-[18%] z-40 w-[185px] whitespace-normal rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-left text-[10px] font-semibold leading-snug text-[var(--text-primary)] shadow-card-hover sm:-top-[4.6rem] sm:right-[24%] sm:w-[215px] sm:text-[11px] ${
                    showClickBubble ? 'invisible' : ''
                  }`}
                >
                  {ORBI_MESSAGES[0]}
                  <span className="absolute -bottom-1.5 right-6 h-2.5 w-2.5 rotate-45 border-b border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:right-7" />
                </div>

                {/* Click Interaction Speech Bubble (separate element so auto-wave clock never resets) */}
                {showClickBubble && (
                  <div className="pointer-events-none absolute -top-[4.25rem] right-[18%] z-40 w-[185px] whitespace-normal rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-left text-[10px] font-semibold leading-snug text-[var(--text-primary)] shadow-card-hover sm:-top-[4.6rem] sm:right-[24%] sm:w-[215px] sm:text-[11px]">
                    {ORBI_MESSAGES[msgIndex]}
                    <span className="absolute -bottom-1.5 right-6 h-2.5 w-2.5 rotate-45 border-b border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:right-7" />
                  </div>
                )}

                {/* Clickable Orbi Button (Robot + Engine locked + 100% synced) */}
                <button
                  type="button"
                  onClick={handleOrbiClick}
                  aria-label="Say hi to Orbi, Edric's AI companion"
                  title="Click Orbi to say hi!"
                  className="relative cursor-pointer rounded-full transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  {/* Cyan pulse ring effect on click */}
                  {isSpinning && (
                    <span
                      aria-hidden="true"
                      className="orbi-click-ring pointer-events-none absolute inset-0 rounded-full border-2 border-cyan-300"
                    />
                  )}

                  <div
                    className={`flex flex-col items-center ${
                      isSpinning ? 'orbi-happy-flip' : ''
                    }`}
                  >
                    {/* Stacked Robot Container */}
                    <div className="relative h-24 w-24 sm:h-28 sm:w-28">
                      <img
                        src={petRobot}
                        alt="Orbi AI pet robot companion"
                        className="pet-body-clip h-full w-full object-contain drop-shadow-md dark:drop-shadow-[0_0_12px_rgba(34,211,238,0.28)]"
                      />
                      <img
                        src={petRobot}
                        alt=""
                        className="pet-arm-wave absolute inset-0 h-full w-full object-contain drop-shadow-md dark:drop-shadow-[0_0_12px_rgba(34,211,238,0.28)]"
                      />
                    </div>

                    {/* Bottom Jet Thruster / Engine Flame (locked to Orbi's base!) */}
                    <div className="pet-thruster-flame pointer-events-none -mt-3 flex flex-col items-center transition-transform duration-200 group-hover:scale-125">
                      <div className="h-1.5 w-6 rounded-full bg-cyan-300/90 blur-[2px]" />
                      <div
                        className="-mt-1 h-5 w-4 bg-gradient-to-b from-white via-cyan-300 to-transparent blur-[1px]"
                        style={{ clipPath: 'polygon(15% 0%, 85% 0%, 50% 100%)' }}
                      />
                      <div className="-mt-5 h-7 w-7 rounded-full bg-cyan-400/45 blur-md" />
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Right Metadata Column */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:col-span-2 lg:flex-col lg:items-end lg:text-right">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  BASED IN
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] lg:justify-end">
                  <span>{SITE_INFO.location}</span>
                  <MapPin size={14} weight="regular" />
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  AVAILABLE FOR
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] lg:justify-end">
                  <span>Freelance &amp; Full-Time</span>
                  <Globe size={14} weight="regular" />
                </p>
              </div>
            </div>

            {/* Right Edge Quick Icons */}
            <div className="flex items-center gap-3 lg:mt-4 lg:flex-col">
              <a
                href={SITE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <GithubLogo size={16} weight="bold" />
              </a>
              <a
                href={SITE_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <LinkedinLogo size={16} weight="bold" />
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                aria-label="Email"
                className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <EnvelopeSimple size={16} weight="bold" />
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                aria-label="Jump to Projects"
                className="text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <Code size={16} weight="bold" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}