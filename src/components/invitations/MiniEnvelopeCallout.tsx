'use client';

import React from 'react';
import styles from './SilverLaceRococo.module.css';

export interface MiniEnvelopeCalloutProps {
  message?: string;
}

export function MiniEnvelopeCallout({
  message = 'You are invited to our wedding',
}: MiniEnvelopeCalloutProps) {
  return (
    <section className={styles.miniCallout} aria-label="Wedding Invitation Note">
      <div className={styles.miniEnvelopeWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/invitations/silver-lace-rococo/mini-lace-envelope.webp"
          alt="Illustrated pearl-white lace wedding envelope"
          className={styles.miniEnvelopeImg}
          loading="lazy"
          draggable={false}
        />
      </div>
      <p className={styles.scriptSubheading}>{message}</p>
    </section>
  );
}
