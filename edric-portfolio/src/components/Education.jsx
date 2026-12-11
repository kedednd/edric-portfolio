import { CalendarBlank, Check } from '@phosphor-icons/react';
import togaDiplomaImg from '../assets/illustrations/toga-diploma.png';
import { EDUCATION_INFO } from '../data/portfolio';

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-[var(--border-subtle)]/70 py-12 sm:py-16"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Left Education Details */}
          <div className="md:col-span-8">
            <p className="section-eyebrow">EDUCATION</p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[26px]">
              {EDUCATION_INFO.course}
            </h2>
            <p className="mt-1 text-sm font-medium text-[var(--text-secondary)] sm:text-base">
              {EDUCATION_INFO.school}
            </p>

            <div className="mt-2.5 inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
              <CalendarBlank size={15} weight="regular" />
              <span>Expected Graduation: {EDUCATION_INFO.graduation}</span>
            </div>

            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {EDUCATION_INFO.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]"
                >
                  <Check
                    size={14}
                    weight="bold"
                    className="text-[var(--text-primary)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Real Toga & Diploma Image */}
          <div className="flex justify-center md:col-span-4 md:justify-end">
            <div className="relative flex h-44 w-44 items-center justify-center rounded-full bg-[var(--bg-surface-alt)]/70 p-3 sm:h-48 sm:w-48">
              <img
                src={togaDiplomaImg}
                alt="Graduation cap and diploma"
                loading="lazy"
                className="h-auto max-h-40 w-full object-contain drop-shadow-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}