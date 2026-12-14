'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { AnimationPhase } from './EnvelopeRenderer';
import { SatinRibbonBow, type RibbonBowState } from './ribbon/SatinRibbonBow';
import styles from './SilverLaceGatefold.module.css';

export interface SilverLaceGatefoldProps {
  phase: AnimationPhase;
  disabled: boolean;
  onOpen: () => void;
  celebrants: string;
  date: string;
  subtitle?: string;
  guestName?: string;
}

const gateTransition = {
  duration: 1.15,
  ease: [0.22, 1, 0.36, 1] as const,
};

/**
 * Symmetrical pearl-ivory embroidered lace gatefold opening with pearl-white satin bow,
 * translucent side drapery curtains, and emerging Rococo invitation card.
 * Reuses EnvelopeRenderer's AnimationPhase state machine without rendering WaxSeal.
 */
export function SilverLaceGatefold({
  phase,
  disabled,
  onOpen,
  celebrants,
  date,
  subtitle,
  guestName,
}: SilverLaceGatefoldProps) {
  const reducedMotion = useReducedMotion();
  const isOpening = phase !== 'closed';
  const gatesMoving =
    phase === 'flap-open' ||
    phase === 'card-rising' ||
    phase === 'settling' ||
    phase === 'settled';
  const cardRevealed =
    phase === 'card-rising' || phase === 'settling' || phase === 'settled';

  const ribbonState: RibbonBowState =
    phase === 'closed'
      ? 'tied'
      : phase === 'seal-press' || phase === 'seal-release'
      ? 'loosening'
      : 'released';

  return (
    <motion.button
      type="button"
      className={styles.stage}
      onClick={onOpen}
      disabled={disabled}
      data-opening-mechanism="silver-lace-gatefold"
      data-phase={phase}
      aria-label={`Open wedding invitation for ${celebrants}`}
      whileHover={!disabled && !reducedMotion ? { y: -2 } : undefined}
      whileTap={!disabled && !reducedMotion ? { scale: 0.99 } : undefined}
    >
      {/* Backdrop behind the invitation */}
      <span className={styles.backdrop} aria-hidden="true" />

      {/* Tall Central Invitation Card revealed behind the gates */}
      <motion.span
        className={styles.card}
        style={{ zIndex: cardRevealed ? 9 : 1 }}
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: gatesMoving ? 1 : 0,
          y: cardRevealed ? -6 : gatesMoving ? 4 : 18,
          scale: cardRevealed ? 1.02 : gatesMoving ? 0.97 : 0.94,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.85,
          delay: reducedMotion ? 0 : gatesMoving && !cardRevealed ? 0.12 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/invitations/silver-lace-rococo/rococo-arch-border.webp"
          alt=""
          className={styles.cardArchImg}
          draggable={false}
        />
        <span className={styles.cardInner}>
          <span className={styles.cardEyebrow}>
            {subtitle || "We're getting married"}
          </span>
          <span className={styles.cardNames}>{celebrants}</span>
          <span className={styles.cardRule} />
          <span className={styles.cardDate}>{date}</span>
        </span>
      </motion.span>

      {/* Soft Translucent Silk Drapery on Both Sides */}
      <motion.span
        className={`${styles.curtain} ${styles.curtainLeft}`}
        aria-hidden="true"
        initial={false}
        animate={{
          x: gatesMoving ? '-82%' : '0%',
          opacity: gatesMoving ? 0.48 : 0.92,
        }}
        transition={reducedMotion ? { duration: 0 } : gateTransition}
      />
      <motion.span
        className={`${styles.curtain} ${styles.curtainRight}`}
        aria-hidden="true"
        initial={false}
        animate={{
          x: gatesMoving ? '82%' : '0%',
          opacity: gatesMoving ? 0.48 : 0.92,
        }}
        transition={reducedMotion ? { duration: 0 } : gateTransition}
      />

      {/* Left Symmetrical Embroidered Lace Gate */}
      <motion.span
        className={`${styles.panel} ${styles.panelLeft}`}
        style={{ zIndex: cardRevealed ? 2 : 4 }}
        aria-hidden="true"
        initial={false}
        animate={{
          rotateY: gatesMoving ? -114 : 0,
        }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { ...gateTransition, delay: isOpening ? 0.14 : 0 }
        }
      >
        <span className={styles.panelFaceFront}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/invitations/silver-lace-rococo/lace-gate-left.webp"
            alt=""
            className={styles.panelLaceImg}
            draggable={false}
          />
          <span className={styles.panelEmbossRim} />
        </span>
        <span className={styles.panelFaceBack} />
      </motion.span>

      {/* Right Symmetrical Embroidered Lace Gate */}
      <motion.span
        className={`${styles.panel} ${styles.panelRight}`}
        style={{ zIndex: cardRevealed ? 2 : 4 }}
        aria-hidden="true"
        initial={false}
        animate={{
          rotateY: gatesMoving ? 114 : 0,
        }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { ...gateTransition, delay: isOpening ? 0.14 : 0 }
        }
      >
        <span className={styles.panelFaceFront}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/invitations/silver-lace-rococo/lace-gate-right.webp"
            alt=""
            className={styles.panelLaceImg}
            draggable={false}
          />
          <span className={styles.panelEmbossRim} />
        </span>
        <span className={styles.panelFaceBack} />
      </motion.span>

      {/* Central Seam Shadow */}
      <motion.span
        className={styles.seamShadow}
        aria-hidden="true"
        initial={false}
        animate={{ opacity: gatesMoving ? 0 : 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.25 }}
      />

      {/* Closed Gate Identity Plaque & Tap Cue */}
      <span className={styles.closedIdentityWrap} aria-hidden="true">
        <motion.span
          className={styles.closedIdentity}
          initial={false}
          animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -6 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.24 }}
        >
          {guestName && (
            <span className="block text-[8px] uppercase tracking-[0.22em] text-[#777B82] mb-0.5">
              For {guestName}
            </span>
          )}
          <span className={styles.closedNames}>{celebrants}</span>
        </motion.span>
      </span>

      <span className={styles.closedTapWrap} aria-hidden="true">
        <motion.span
          className={styles.closedTap}
          initial={false}
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
        >
          Tap to open
        </motion.span>
      </span>

      {/* Pearl-White Satin Ribbon Bow (SVG fabric paths) */}
      <span className={styles.bowWrap} aria-hidden="true">
        <SatinRibbonBow variant="pearl-white" state={ribbonState} />
      </span>
    </motion.button>
  );
}
