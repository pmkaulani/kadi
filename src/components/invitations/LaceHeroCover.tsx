'use client';

import React from 'react';
import styles from './LaceHeroCover.module.css';

export interface LaceHeroCoverProps {
  celebrants: string;
  subtitle?: string;
  date: string;
  venue?: string;
  city?: string;
  guestName?: string;
}

function splitCouple(celebrants: string): [string, string] | null {
  if (celebrants.includes(' & ')) {
    const parts = celebrants.split(' & ').map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) return [parts[0], parts[1]];
  }
  if (celebrants.includes(' and ')) {
    const parts = celebrants.split(' and ').map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) return [parts[0], parts[1]];
  }
  return null;
}

export function LaceHeroCover({
  celebrants,
  subtitle,
  date,
  venue,
  city,
  guestName,
}: LaceHeroCoverProps) {
  const couple = splitCouple(celebrants);

  return (
    <section className={styles.heroWrap} aria-label="Wedding Invitation Cover">
      <div className={styles.cardFrame}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/invitations/silver-lace-rococo/rococo-arch-border.webp"
          alt="Silver and pearl embroidered Rococo floral arch"
          className={styles.archBackdrop}
          draggable={false}
        />

        <div className={styles.content}>
          <p className={styles.eyebrow}>{subtitle || "We're getting married"}</p>

          {guestName && <p className={styles.guestLine}>Prepared for {guestName}</p>}

          {couple ? (
            <h1 className={styles.names}>
              <span>{couple[0]}</span>
              <span className={styles.amp}>&amp;</span>
              <span>{couple[1]}</span>
            </h1>
          ) : (
            <h1 className={styles.names}>{celebrants}</h1>
          )}

          <span className={styles.rule} aria-hidden="true" />

          <p className={styles.date}>{date}</p>

          {(venue || city) && (
            <p className={styles.venue}>
              {[venue, city].filter(Boolean).join(' · ')}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
