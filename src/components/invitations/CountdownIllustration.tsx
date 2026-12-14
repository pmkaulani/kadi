'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { parseEventDateTime, calculateCountdown } from '@/lib/countdown/timer';
import styles from './SilverLaceRococo.module.css';

export interface CountdownIllustrationProps {
  eventDate: string;
  eventTime?: string;
  timezone?: string;
  caption?: string;
}

function ClassicalColumn({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 80 210"
      className={`${styles.columnSvg} ${side === 'right' ? styles.columnRight : ''}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Corinthian capital with scrollwork & blossoms */}
      <path d="M12 24 H68 L64 34 H16 Z" fill="#F1F2F5" stroke="#858A92" strokeWidth="1" />
      <path
        d="M16 34 C12 42, 22 48, 24 40 C28 50, 52 50, 56 40 C58 48, 68 42, 64 34"
        fill="#E8E9ED"
        stroke="#858A92"
        strokeWidth="1"
      />
      {/* Fluted column shaft */}
      <rect x="24" y="48" width="32" height="134" fill="#FAF9F7" stroke="#858A92" strokeWidth="1" />
      <line x1="31" y1="52" x2="31" y2="178" stroke="#C8CACE" strokeWidth="1" />
      <line x1="40" y1="52" x2="40" y2="178" stroke="#C8CACE" strokeWidth="1" />
      <line x1="49" y1="52" x2="49" y2="178" stroke="#C8CACE" strokeWidth="1" />
      {/* Base plinth */}
      <rect x="18" y="182" width="44" height="8" rx="1" fill="#ECEEF2" stroke="#858A92" strokeWidth="1" />
      <rect x="12" y="190" width="56" height="10" rx="1" fill="#E3E5EA" stroke="#858A92" strokeWidth="1" />
      {/* Draped white floral garland */}
      <circle cx="24" cy="48" r="6" fill="#FFFFFF" stroke="#858A92" strokeWidth="0.9" />
      <circle cx="34" cy="56" r="5" fill="#F2F4F8" stroke="#858A92" strokeWidth="0.9" />
      <circle cx="52" cy="70" r="5.5" fill="#FFFFFF" stroke="#858A92" strokeWidth="0.9" />
      <circle cx="26" cy="176" r="6" fill="#FFFFFF" stroke="#858A92" strokeWidth="0.9" />
      <circle cx="48" cy="182" r="5" fill="#F2F4F8" stroke="#858A92" strokeWidth="0.9" />
      <path d="M22 52 C34 64, 48 68, 56 76" stroke="#9AA0A8" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * Silver Lace Rococo Countdown: 3 separated counters (Days, Hours, Minutes)
 * flanked by delicate classical Corinthian columns adorned with white flowers.
 */
export function CountdownIllustration({
  eventDate,
  eventTime,
  timezone = 'Africa/Nairobi',
  caption = "Let's celebrate the beginning of the loveliest chapter of our story.",
}: CountdownIllustrationProps) {
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date>(() => new Date(0));

  const parsed = useMemo(
    () => parseEventDateTime(eventDate, eventTime, timezone),
    [eventDate, eventTime, timezone]
  );

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
  }, []);

  useEffect(() => {
    if (!mounted || !parsed.isValid) return;
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, [mounted, parsed.isValid]);

  const countdown = useMemo(() => {
    if (!parsed.isValid) return { days: 0, hours: 0, minutes: 0 };
    return calculateCountdown(parsed.targetDate, now, {});
  }, [parsed, now]);

  const counters = [
    { value: String(countdown.days).padStart(2, '0'), label: 'DAYS' },
    { value: String(countdown.hours).padStart(2, '0'), label: 'HOURS' },
    { value: String(countdown.minutes).padStart(2, '0'), label: 'MINUTES' },
  ];

  return (
    <section className={styles.countdownSection} aria-label="Wedding Countdown">
      <h2 className={styles.scriptHeading}>Countdown</h2>
      <p className={styles.sectionSubline}>The big day is getting closer</p>

      <div className={styles.countdownStage}>
        <ClassicalColumn side="left" />

        <div className={styles.countersGrid} suppressHydrationWarning>
          {counters.map((item) => (
            <div key={item.label} className={styles.counterItem}>
              <span className={styles.counterValue}>
                {mounted ? item.value : '--'}
              </span>
              <span className={styles.counterLabel}>{item.label}</span>
            </div>
          ))}
        </div>

        <ClassicalColumn side="right" />
      </div>

      <p className={styles.countdownCaption}>{caption}</p>
    </section>
  );
}
