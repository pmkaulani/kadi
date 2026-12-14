'use client';

import React from 'react';
import { JourneyIllustration } from './JourneyIllustration';
import styles from './SilverLaceRococo.module.css';

interface StoryMilestone {
  yearOrDate: string;
  title: string;
  story: string;
  location?: string;
}

interface ScheduleItem {
  time: string;
  title: string;
  description?: string;
  location?: string;
}

function WeddingDayIllustration({ index }: { index: number }) {
  const v = index % 4;
  if (v === 0) {
    // Interlocking rings
    return (
      <svg viewBox="0 0 80 80" className={styles.scheduleIllustration} fill="none" aria-hidden="true">
        <circle cx="32" cy="42" r="14" stroke="#858A92" strokeWidth="1.4" />
        <circle cx="48" cy="42" r="14" stroke="#858A92" strokeWidth="1.4" />
        <polygon points="32,22 36,26 32,29 28,26" fill="#FFFFFF" stroke="#858A92" strokeWidth="1" />
      </svg>
    );
  }
  if (v === 1) {
    // Cocktail coupe
    return (
      <svg viewBox="0 0 80 80" className={styles.scheduleIllustration} fill="none" aria-hidden="true">
        <path d="M24 24 H56 C54 38, 46 44, 40 44 C34 44, 26 38, 24 24 Z" fill="#E8E9ED" stroke="#858A92" strokeWidth="1.2" />
        <line x1="40" y1="44" x2="40" y2="62" stroke="#858A92" strokeWidth="1.2" />
        <line x1="28" y1="62" x2="52" y2="62" stroke="#858A92" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (v === 2) {
    // Tiered cake / dinner
    return (
      <svg viewBox="0 0 80 80" className={styles.scheduleIllustration} fill="none" aria-hidden="true">
        <rect x="20" y="46" width="40" height="16" rx="2" fill="#F2F3F6" stroke="#858A92" strokeWidth="1.2" />
        <rect x="27" y="32" width="26" height="14" rx="2" fill="#FEFDFC" stroke="#858A92" strokeWidth="1.2" />
        <line x1="15" y1="62" x2="65" y2="62" stroke="#858A92" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  // Formal dancing shoes & dress
  return (
    <svg viewBox="0 0 80 80" className={styles.scheduleIllustration} fill="none" aria-hidden="true">
      <path d="M34 22 L46 22 L54 58 C44 62, 36 62, 26 58 Z" fill="#F2F3F6" stroke="#858A92" strokeWidth="1.2" />
      <path d="M35 34 H45" stroke="#858A92" strokeWidth="1" />
    </svg>
  );
}

function AttireGuestsIllustration() {
  return (
    <svg viewBox="0 0 220 96" className="w-48 h-auto mx-auto text-[#858A92]" fill="none" aria-hidden="true">
      {/* Delicate silhouette line-art of formally attired wedding guests */}
      {[34, 72, 110, 148, 186].map((cx, i) => (
        <g key={cx}>
          <circle cx={cx} cy="22" r="5" fill="#E8E9ED" stroke="currentColor" strokeWidth="1" />
          {i % 2 === 0 ? (
            <path
              d={`M${cx - 6} 32 H${cx + 6} L${cx + 12} 84 H${cx - 12} Z`}
              fill="#F3F4F6"
              stroke="currentColor"
              strokeWidth="1"
            />
          ) : (
            <path
              d={`M${cx - 7} 32 H${cx + 7} L${cx + 8} 60 H${cx + 4} L${cx + 4} 84 H${cx - 4} L${cx - 4} 60 H${cx - 8} Z`}
              fill="#E5E7EC"
              stroke="currentColor"
              strokeWidth="1"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

export function SilverLaceJourneySection({ milestones }: { milestones: StoryMilestone[] }) {
  if (!milestones || milestones.length === 0) return null;

  return (
    <section className={styles.journeySection} aria-label="Our Journey">
      <h2 className={styles.scriptHeading}>Our Journey</h2>
      <p className={styles.sectionSubline}>A love story in a few short chapters</p>

      <div className={styles.journeyList}>
        {milestones.map((m, idx) => {
          const isAlt = idx % 2 === 1;
          return (
            <article
              key={`${m.title}-${idx}`}
              className={`${styles.journeyRow} ${isAlt ? styles.journeyRowAlt : ''}`}
            >
              {isAlt && (
                <JourneyIllustration index={idx} className={styles.journeyIllustration} />
              )}
              <div>
                <p className={styles.journeyMeta}>
                  {[m.yearOrDate, m.location].filter(Boolean).join(' · ')}
                </p>
                <h3 className={styles.journeyTitle}>{m.title}</h3>
                <p className={styles.journeyCopy}>{m.story}</p>
              </div>
              {!isAlt && (
                <JourneyIllustration index={idx} className={styles.journeyIllustration} />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function SilverLaceScheduleSection({
  items,
  date,
  venue,
}: {
  items: ScheduleItem[];
  date?: string;
  venue?: string;
}) {
  if (!items || items.length === 0) return null;

  return (
    <section className={styles.scheduleSection} aria-label="Our Wedding Day">
      <h2 className={styles.scriptHeading}>Our Wedding Day</h2>
      {(date || venue) && (
        <p className={styles.sectionSubline}>{[date, venue].filter(Boolean).join(' · ')}</p>
      )}

      <div className={styles.scheduleList}>
        {items.map((item, idx) => (
          <article key={`${item.time}-${idx}`} className={styles.scheduleRow}>
            <WeddingDayIllustration index={idx} />
            <div>
              <p className={styles.scheduleTime}>{item.time}</p>
              <h3 className={styles.scheduleTitle}>{item.title}</h3>
              {item.description && <p className={styles.scheduleDesc}>{item.description}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SilverLaceDressCodeSection({
  dressCode,
  colors,
}: {
  dressCode?: string;
  colors?: string[];
}) {
  if (!dressCode && (!colors || colors.length === 0)) return null;

  return (
    <section className={styles.dressCodeSection} aria-label="Dress Code">
      <h2 className={styles.scriptHeading}>Dress Code</h2>
      <div className="mt-4">
        <AttireGuestsIllustration />
      </div>
      <p className={styles.dressCodeLabel}>Formal Attire</p>
      <p className={styles.dressCodeCopy}>{dressCode}</p>
      {colors && colors.length > 0 && (
        <div className={styles.swatches} aria-label="Suggested colour palette">
          {colors.map((hex, i) => (
            <span
              key={`${hex}-${i}`}
              className={styles.swatch}
              style={{ backgroundColor: hex }}
              title={hex}
            />
          ))}
        </div>
      )}
    </section>
  );
}
