'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { TemplateDefinition } from '@/lib/templates/types';
import type { EventDesignEntity } from '@/lib/db/types';
import type { SageGatefoldPhase } from './timelines';
import { SatinRibbonBow, type RibbonBowState } from './SatinRibbonBow';
import { EnvelopeFoldPanel } from './EnvelopeFoldPanel';
import { SageBotanicalLiner } from './SageBotanicalLiner';
import { SageBotanicalCover } from './SageBotanicalCover';

export interface EmbossedGatefoldEnvelopeProps {
  phase: SageGatefoldPhase;
  template: TemplateDefinition;
  design?: Partial<EventDesignEntity>;
  celebrants: string;
  subtitle?: string;
  date?: string;
  city?: string;
  guestName?: string;
  onOpen: () => void;
}

/**
 * Experience B — Portrait ivory gatefold envelope with physically pressed ornamental
 * embossed doors hinged from their outer edges, olive-sage satin bow, and name plaque.
 */
export function EmbossedGatefoldEnvelope({
  phase,
  template,
  design,
  celebrants,
  subtitle,
  date,
  city,
  guestName,
  onOpen,
}: EmbossedGatefoldEnvelopeProps) {
  const reducedMotion = useReducedMotion();

  const ribbonState: RibbonBowState =
    phase === 'closed'
      ? 'tied'
      : phase === 'ribbon-release'
      ? 'loosening'
      : 'released';

  const doorsOpen =
    phase === 'gatefold-opening' ||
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
    ? { y: '-2%', scale: 1.04, opacity: 1 }
    : cardEmerging
    ? { y: '-12%', scale: 0.98, opacity: 1 }
    : linerVisible
    ? { y: '0%', scale: 0.92, opacity: 1 }
    : doorsOpen
    ? { y: '3%', scale: 0.9, opacity: 0.8 }
    : { y: '6%', scale: 0.88, opacity: 0 };

  const gatefoldEase = [0.22, 1, 0.36, 1] as const;

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={phase !== 'closed'}
      aria-label="Open your gatefold invitation"
      data-opening-mechanism="sage-gatefold"
      data-phase={phase}
      className="relative block w-[min(340px,86vw)] sm:w-[min(380px,82vw)] aspect-[3/4.2] mx-auto p-0 border-0 bg-transparent cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A4A2D] rounded-sm"
      style={{
        perspective: '1650px',
        WebkitPerspective: '1650px',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Tabletop shadow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-5 left-[8%] right-[8%] h-8 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(36, 40, 30, 0.26) 0%, transparent 72%)',
          filter: 'blur(9px)',
        }}
      />

      <div
        className="relative w-full h-full rounded-[2px] shadow-[0_20px_44px_rgba(32,36,26,0.2),0_3px_8px_rgba(32,36,26,0.08)]"
        style={{
          transformStyle: 'preserve-3d',
          backgroundColor: '#F3EDE0',
        }}
      >
        {/* Inside Pocket Liner (Sage & Olive Botanical) */}
        <div
          className="absolute inset-0 rounded-[2px] overflow-hidden"
          style={{ zIndex: 1 }}
        >
          <SageBotanicalLiner />
        </div>

        {/* Emerging Invitation Card (sits behind closed gatefold doors, revealed smoothly) */}
        <motion.div
          className="absolute inset-[3%] rounded-[2px] overflow-hidden shadow-[0_18px_36px_rgba(28,36,22,0.22),0_4px_10px_rgba(28,36,22,0.1)]"
          style={{
            zIndex: cardEmerging || coverSettling ? 12 : 3,
            transformOrigin: '50% 60%',
            visibility: doorsOpen ? 'visible' : 'hidden',
          }}
          initial={false}
          animate={cardAnimate}
          transition={{
            duration: reducedMotion ? 0 : coverSettling ? 0.85 : 0.9,
            ease: gatefoldEase,
          }}
        >
          <SageBotanicalCover
            template={template}
            design={design}
            celebrants={celebrants}
            subtitle={subtitle}
            date={date}
            city={city}
            guestName={guestName}
          />
        </motion.div>

        {/* Left Gatefold Door (hinged from outer left edge) */}
        <EnvelopeFoldPanel
          axis="y"
          hinge="left"
          isOpen={doorsOpen}
          openAngleDeg={-148}
          duration={0.95}
          delay={0}
          zIndexClosed={9}
          zIndexOpen={2}
          className="gatefold-panel absolute top-0 bottom-0 left-0 w-[calc(50%-1px)] pointer-events-none"
          frontFace={
            <div
              className="w-full h-full relative overflow-hidden"
              style={{
                backgroundColor: '#EFE7D8',
                boxShadow:
                  'inset -1px 0 0 rgba(105, 92, 72, 0.28), inset 2px 2px 6px rgba(255, 255, 255, 0.65), inset -3px -2px 8px rgba(96, 84, 66, 0.16)',
              }}
            >
              {/* Physically pressed embossed ornamental scrollwork */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/invitations/sage-gatefold/embossed-panel-left.webp"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover select-none pointer-events-none"
                draggable={false}
              />
              {/* Restrained highlight & bevel shadow along inner seam edge */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0.22) 0%, transparent 18%, transparent 88%, rgba(56,48,36,0.14) 100%)',
                }}
              />
            </div>
          }
          backFace={
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(90deg, #ECE4D4 0%, #F5EFE3 100%)',
                boxShadow: 'inset 0 0 14px rgba(58, 52, 40, 0.1)',
              }}
            />
          }
        />

        {/* Right Gatefold Door (hinged from outer right edge) */}
        <EnvelopeFoldPanel
          axis="y"
          hinge="right"
          isOpen={doorsOpen}
          openAngleDeg={148}
          duration={0.95}
          delay={0}
          zIndexClosed={9}
          zIndexOpen={2}
          className="gatefold-panel absolute top-0 bottom-0 right-0 w-[calc(50%-1px)] pointer-events-none"
          frontFace={
            <div
              className="w-full h-full relative overflow-hidden"
              style={{
                backgroundColor: '#EFE7D8',
                boxShadow:
                  'inset 1px 0 0 rgba(105, 92, 72, 0.28), inset -2px 2px 6px rgba(255, 255, 255, 0.55), inset 3px -2px 8px rgba(96, 84, 66, 0.16)',
              }}
            >
              {/* Physically pressed embossed ornamental scrollwork */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/invitations/sage-gatefold/embossed-panel-right.webp"
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover select-none pointer-events-none"
                draggable={false}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(270deg, rgba(255,255,255,0.2) 0%, transparent 18%, transparent 88%, rgba(56,48,36,0.14) 100%)',
                }}
              />
            </div>
          }
          backFace={
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(270deg, #ECE4D4 0%, #F5EFE3 100%)',
                boxShadow: 'inset 0 0 14px rgba(58, 52, 40, 0.1)',
              }}
            />
          }
        />

        {/* Central Seam Shadow (becomes sharper as ribbon releases before doors swing) */}
        <motion.div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            zIndex: 10,
            width: phase === 'ribbon-release' ? '3px' : '2px',
            background: 'rgba(34, 30, 24, 0.65)',
            boxShadow: '0 0 4px rgba(34, 30, 24, 0.25)',
          }}
          animate={{ opacity: doorsOpen ? 0 : 1 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
        />

        {/* Small Rectangular Name Plaque pressed onto the closed gatefold */}
        <div
          className="absolute inset-x-0 top-[18%] flex justify-center px-4 pointer-events-none"
          style={{ zIndex: 11 }}
        >
          <motion.div
            animate={{
              opacity: phase === 'closed' ? 1 : 0,
              y: phase === 'closed' ? 0 : -6,
            }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
          >
            <div
              className="px-4 py-2 bg-[#F5EFE3]/95 border border-[rgba(116,105,86,0.38)] text-center min-w-[168px]"
              style={{
                boxShadow:
                  '0 3px 8px rgba(40, 36, 28, 0.1), inset 0 1px 0 rgba(255,255,255,0.8), inset 0 0 0 2px rgba(240,232,216,0.9)',
              }}
            >
              {guestName && (
                <p className="text-[8px] uppercase tracking-[0.22em] text-[#6E6758] mb-0.5">
                  {guestName}
                </p>
              )}
              <p className="font-serif italic text-sm sm:text-base text-[#3D4732] tracking-wide whitespace-nowrap">
                {celebrants}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Quiet Tap Cue */}
        <motion.div
          className="absolute inset-x-0 bottom-[14%] px-6 text-center pointer-events-none"
          style={{ zIndex: 11 }}
          animate={{ opacity: phase === 'closed' ? 1 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.2 }}
        >
          <span className="inline-block px-3 py-1 bg-[#F5EFE3]/85 border border-[rgba(116,105,86,0.22)] text-[9px] uppercase tracking-[0.3em] text-[#525E44] font-medium">
            Tap to untie
          </span>
        </motion.div>

        {/* Olive-Sage Satin Ribbon Bow */}
        <div
          className="absolute inset-x-0 top-[50%] -translate-y-1/2 pointer-events-none"
          style={{ zIndex: 14 }}
        >
          <SatinRibbonBow variant="sage-satin" state={ribbonState} />
        </div>
      </div>
    </button>
  );
}
