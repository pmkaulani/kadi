'use client';

import type { ReactNode } from 'react';
import styles from './LaceOrnamentalFrame.module.css';

export function LaceOrnamentalFrame({ children }: { children: ReactNode }) {
  return (
    <section className={styles.frame} aria-label="Ornamental Event Details Frame">
      {/* Antique Silver Rococo Floral Frame Artwork */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/invitations/silver-lace-rococo/rococo-event-frame.webp"
        alt=""
        aria-hidden="true"
        className={styles.ornamentImg}
        loading="lazy"
        draggable={false}
      />
      <svg
        className={styles.ornament}
        viewBox="0 0 460 620"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <rect x="44" y="54" width="372" height="512" rx="22" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
      </svg>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
