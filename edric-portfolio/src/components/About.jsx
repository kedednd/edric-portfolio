import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Quotes,
  User,
} from '@phosphor-icons/react';
import { ABOUT_CONTENT } from '../data/portfolio';

export default function About() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const activeQuote = ABOUT_CONTENT.quotes[quoteIndex];

  return (
    <section
      id="about"
      className="border-t border-[var(--border-subtle)]/70 py-12 sm:py-16"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Bio Column */}
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <p className="section-eyebrow">ABOUT ME</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
                {ABOUT_CONTENT.bio}
              </p>

              {expanded && (
                <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-3">
                  {ABOUT_CONTENT.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                    >
                      <Check
                        size={14}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-[var(--text-primary)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="btn-primary text-xs"
              >
                <span>{expanded ? 'Show Less' : 'Learn More'}</span>
                <ArrowRight size={15} weight="bold" />
              </button>
            </div>
          </div>

          {/* Center Dark Quote Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full min-h-[210px] flex-col justify-between rounded-2xl bg-[#222220] p-6 text-[#FAF9F6] shadow-card dark:border dark:border-[#2F2D29]">
              <div>
                <Quotes
                  size={28}
                  weight="fill"
                  className="text-[#6E6B64]"
                  aria-hidden="true"
                />
                <p className="mt-3 text-lg font-bold tracking-tight text-white sm:text-xl">
                  {activeQuote.quote}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white">
                    <User size={18} weight="regular" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-white">
                      {activeQuote.author}
                    </p>
                    <p className="text-[11px] text-[#B3AFA6]">
                      {activeQuote.role}
                    </p>
                  </div>
                </div>

                {/* Interactive Carousel Dots */}
                <div
                  className="flex items-center gap-1.5"
                  role="tablist"
                  aria-label="Developer quotes"
                >
                  {ABOUT_CONTENT.quotes.map((item, idx) => (
                    <button
                      key={item.quote}
                      type="button"
                      role="tab"
                      aria-selected={idx === quoteIndex}
                      aria-label={`View quote ${idx + 1}`}
                      onClick={() => setQuoteIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        idx === quoteIndex
                          ? 'w-4 bg-white'
                          : 'w-2 bg-white/30 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Stats Card (Non-numeric verifiable highlights) */}
          <div className="lg:col-span-3">
            <div className="wireframe-card flex h-full flex-col items-center justify-between p-5 text-center">
              <p className="section-eyebrow">MY STATS</p>

              {/* Wireframe Ring Visual (No fabricated percentages) */}
              <div className="my-3 flex h-20 w-20 items-center justify-center rounded-full border-[5px] border-[var(--text-primary)] bg-[var(--bg-surface-alt)]">
                <span className="text-xs font-extrabold tracking-wider text-[var(--text-primary)]">
                  DEV
                </span>
              </div>

              <div className="w-full space-y-1.5 border-t border-[var(--border-subtle)] pt-3 text-left">
                {ABOUT_CONTENT.statsHighlights.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between gap-2 text-[11px]"
                  >
                    <span className="text-[var(--text-secondary)]">
                      {stat.label}
                    </span>
                    <span className="font-semibold text-[var(--text-primary)] text-right">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}