import { SERVICES } from '../data/portfolio';
import ServiceCard from './ServiceCard';

export default function WhatIDo() {
  return (
    <section
      aria-labelledby="what-i-do-heading"
      className="border-t border-[var(--border-subtle)]/70 py-12 sm:py-14"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Intro Column */}
          <div className="lg:col-span-4">
            <p className="section-eyebrow">WHAT I DO</p>
            <h2
              id="what-i-do-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[26px]"
            >
              Design. Build. Innovate.
            </h2>
            <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              End-to-end digital solutions tailored to your goals.
            </p>
          </div>

          {/* Right 4 Horizontal Service Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-4">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}