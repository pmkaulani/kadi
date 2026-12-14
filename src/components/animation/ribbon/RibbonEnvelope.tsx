'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { TemplateDefinition } from '@/lib/templates/types';
import type { EventDesignEntity } from '@/lib/db/types';
import type { BlueFloralPhase } from './timelines';
import { SatinRibbonBow, type RibbonBowState } from './SatinRibbonBow';
import { EnvelopeFoldPanel } from './EnvelopeFoldPanel';
import { BlueFloralLiner } from './BlueFloralLiner';
import { BlueFloralCover } from './BlueFloralCover';

export interface RibbonEnvelopeProps {
  phase: BlueFloralPhase;
  template: TemplateDefinition;
  design?: Partial<EventDesignEntity>;
  celebrants: string;
  hosts?: string;
  subtitle?: string;
  date?: string;
  city?: string;
  guestName?: string;
  onOpen: () => void;
}

/**
 * Experience A — Tall portrait ivory envelope with asymmetric diagonal + side folds,
 * fine central crease, silver-grey satin bow, blue floral liner, and emerging portrait card.
 */
export function RibbonEnvelope({
  phase,
  template,
  design,
  celebrants,
  hosts,
  subtitle,
  date,
  city,
  guestName,
  onOpen,
}: RibbonEnvelopeProps) {
  const reducedMotion = useReducedMotion();

  const ribbonState: RibbonBowState =
    phase === 'closed'
      ? 'tied'
      : phase === 'ribbon-release'
      ? 'loosening'
      : 'released';

  const foldsOpen =
    phase === 'folds-opening' ||
    phase === 'liner-reveal' ||
    phase === 'card-emerging' ||
    phase === 'cover-settling' ||
    phase === 'site-transition';

  const linerVisible =
    phase === 'liner-reveal' ||
    phase === 'card-emerging' ||
    phase === 'cover-settling' ||
    phase === 'site-transition';

  const cardEmerging = phase === 'card-emerging';
  const coverSettling = phase === 'cover-settling' || phase === 'site-transition';

  const cardAnimate = coverSettling
    ? { y: '-4%', rotate: 0, scale: 1.03, opacity: 1 }
    : cardEmerging
    ? { y: '-22%', rotate: -1.1, scale: 0.97, opacity: 1 }
    : linerVisible
    ? { y: '2%', rotate: -0.4, scale: 0.9, opacity: 1 }
    : foldsOpen
    ? { y: '8%', rotate: 0, scale: 0.88, opacity: 0.72 }
    : { y: '12%', rotate: 0, scale: 0.86, opacity: 0 };

  const foldEase = [0.22, 1, 0.36, 1] as const;

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={phase !== 'closed'}
      aria-label="Open your invitation envelope"
      data-opening-mechanism="blue-floral-fold"
      data-phase={phase}
      className="relative block w-[min(340px,86vw)] sm:w-[min(380px,82vw)] aspect-[3/4.2] mx-auto p-0 border-0 bg-transparent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D3557] rounded-sm"
      style={{
        perspective: '1600px',
        WebkitPerspective: '1600px',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Tabletop contact shadow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-5 left-[8%] right-[8%] h-8 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(24, 30, 44, 0.24) 0%, transparent 72%)',
          filter: 'blur(8px)',
        }}
      />

      {/* Base Envelope Pocket + Blue Floral Liner */}
      <div
        className="relative w-full h-full rounded-[2px] shadow-[0_18px_42px_rgba(25,28,36,0.18),0_2px_6px_rgba(25,28,36,0.08)]"
        style={{
          transformStyle: 'preserve-3d',
          backgroundColor: '#F3ECE0',
        }}
      >
        {/* Inside Pocket Liner (revealed as diagonal folds open) */}
        <div
          className="absolute inset-0 rounded-[2px] overflow-hidden"
          style={{ zIndex: 1 }}
        >
          <BlueFloralLiner />
        </div>

        {/* Emerging Portrait Invitation Card (sits behind closed folds, emerges smoothly) */}
        <motion.div
          className="absolute left-[7%] right-[7%] top-[6%] bottom-[6%] rounded-[2px] overflow-hidden shadow-[0_18px_36px_rgba(20,28,45,0.22),0_4px_10px_rgba(20,28,45,0.1)]"
          style={{
            zIndex: cardEmerging || coverSettling ? 12 : 3,
            transformOrigin: '50% 100%',
            visibility: foldsOpen ? 'visible' : 'hidden',
          }}
          initial={false}
          animate={cardAnimate}
          transition={{
            duration: reducedMotion ? 0 : coverSettling ? 0.85 : 0.92,
            ease: foldEase,
          }}
        >
          <BlueFloralCover
            template={template}
            design={design}
            celebrants={celebrants}
            hosts={hosts}
            subtitle={subtitle}
            date={date}
            city={city}
            guestName={guestName}
          />
        </motion.div>

        {/* Individual Fold Surface 1: Top Diagonal Envelope Flap */}
        <EnvelopeFoldPanel
          axis="x"
          hinge="top"
          isOpen={foldsOpen}
          openAngleDeg={152}
          duration={0.86}
          delay={0}
          zIndexClosed={7}
          zIndexOpen={2}
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: 'polygon(-1% -1%, 101% -1%, 50% 49.5%)' }}
          frontFace={
            <div
              className="w-full h-full"
              style={{
                background:
                  'linear-gradient(175deg, #F8F2E7 0%, #EFE5D5 78%, #E4D7C4 100%)',
                boxShadow: 'inset 0 -2px 8px rgba(72, 58, 42, 0.12)',
              }}
            />
          }
          backFace={
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(180deg, #F6EFE3 0%, #EAE0CF 100%)',
              }}
            />
          }
        />

        {/* Individual Fold Surface 2: Bottom Diagonal Envelope Flap */}
        <EnvelopeFoldPanel
          axis="x"
          hinge="bottom"
          isOpen={foldsOpen}
          openAngleDeg={-152}
          duration={0.86}
          delay={0.05}
          zIndexClosed={7}
          zIndexOpen={2}
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: 'polygon(-1% 101%, 101% 101%, 50% 50.5%)' }}
          frontFace={
            <div
              className="w-full h-full"
              style={{
                background:
                  'linear-gradient(5deg, #EFE5D5 0%, #F7F1E6 74%, #E8DCC9 100%)',
                boxShadow: 'inset 0 2px 8px rgba(72, 58, 42, 0.1)',
              }}
            />
          }
          backFace={
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(0deg, #F6EFE3 0%, #EAE0CF 100%)',
              }}
            />
          }
        />

        {/* Individual Fold Surface 3: Left Diagonal Wing */}
        <EnvelopeFoldPanel
          axis="y"
          hinge="left"
          isOpen={foldsOpen}
          openAngleDeg={-146}
          duration={0.92}
          delay={0.12}
          zIndexClosed={8}
          zIndexOpen={2}
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: 'polygon(-1% -1%, 51.2% 50%, -1% 101%)' }}
          frontFace={
            <div
              className="w-full h-full relative"
              style={{
                background:
                  'linear-gradient(110deg, #F7F0E4 0%, #EFE5D4 72%, #E5D9C6 100%)',
                boxShadow: 'inset -2px 0 8px rgba(72, 58, 42, 0.14)',
              }}
            />
          }
          backFace={
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(90deg, #EAE0CF 0%, #F6EFE3 100%)',
              }}
            />
          }
        />

        {/* Individual Fold Surface 4: Right Vertical / Diagonal Panel with Fine Central Fold */}
        <EnvelopeFoldPanel
          axis="y"
          hinge="right"
          isOpen={foldsOpen}
          openAngleDeg={148}
          duration={0.94}
          delay={0.08}
          zIndexClosed={9}
          zIndexOpen={2}
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: 'polygon(100% 0%, 50% 0%, 50% 100%, 100% 100%)' }}
          frontFace={
            <div
              className="w-full h-full relative"
              style={{
                background:
                  'linear-gradient(250deg, #F7F0E4 0%, #F1E8D9 68%, #E6DAC7 100%)',
                borderLeft: '1px solid rgba(132, 118, 96, 0.28)',
              }}
            >
              {/* Subtle diagonal crease echo on right panel */}
              <svg
                viewBox="0 0 100 140"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full opacity-35"
                aria-hidden="true"
              >
                <line x1="100" y1="0" x2="50" y2="70" stroke="#B7A88E" strokeWidth="0.45" />
                <line x1="100" y1="140" x2="50" y2="70" stroke="#B7A88E" strokeWidth="0.45" />
              </svg>
            </div>
          }
          backFace={
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(270deg, #EAE0CF 0%, #F6EFE3 100%)',
              }}
            />
          }
        />

        {/* Crisp Central Vertical Seam + Diagonal Fold Creases on Closed Envelope */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 10 }}
          animate={{ opacity: foldsOpen ? 0 : 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.22 }}
        >
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-[rgba(128,113,92,0.34)] shadow-[1px_0_3px_rgba(60,48,34,0.16)]" />
        </motion.div>

        {/* Couple / Recipient Names above the Ribbon + Tap to Open Prompt below */}
        <motion.div
          className="absolute inset-x-0 top-[15%] px-6 text-center pointer-events-none"
          style={{ zIndex: 11 }}
          animate={{
            opacity: phase === 'closed' ? 1 : 0,
            y: phase === 'closed' ? 0 : -6,
          }}
          transition={{ duration: reducedMotion ? 0 : 0.26 }}
        >
          {guestName && (
            <p className="text-[9px] uppercase tracking-[0.26em] text-[#7D6E59] mb-1.5">
              For {guestName}
            </p>
          )}
          <p className="font-serif italic text-xl sm:text-2xl text-[#5F5445] tracking-wide drop-shadow-[0_1px_0_rgba(255,255,255,0.75)]">
            {celebrants}
          </p>
        </motion.div>

        <motion.div
          className="absolute inset-x-0 bottom-[16%] px-6 text-center pointer-events-none"
          style={{ zIndex: 11 }}
          animate={{ opacity: phase === 'closed' ? 1 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
        >
          <span className="inline-block text-[9.5px] uppercase tracking-[0.34em] text-[#776956] font-medium">
            Tap to open
          </span>
        </motion.div>

        {/* Silver-Grey Satin Ribbon Bow */}
        <div
          className="absolute inset-x-0 top-[46%] -translate-y-1/2 pointer-events-none"
          style={{ zIndex: 14 }}
        >
          <SatinRibbonBow variant="silver-satin" state={ribbonState} />
        </div>
      </div>
    </button>
  );
}
