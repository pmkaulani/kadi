'use client';

import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type SatinRibbonVariant = 'silver-satin' | 'sage-satin' | 'pearl-white';
export type RibbonBowState = 'tied' | 'loosening' | 'released';

export interface SatinRibbonBowProps {
  variant: SatinRibbonVariant;
  state: RibbonBowState;
  className?: string;
}

const RIBBON_PALETTES: Record<
  SatinRibbonVariant,
  {
    bandLight: string;
    bandMid: string;
    bandDark: string;
    loopHighlight: string;
    loopMid: string;
    loopShadow: string;
    cavityDark: string;
    knotHighlight: string;
    knotShadow: string;
    edgeStroke: string;
  }
> = {
  'silver-satin': {
    bandLight: '#E7E9EE',
    bandMid: '#C3C7CF',
    bandDark: '#8F95A2',
    loopHighlight: '#F4F6FA',
    loopMid: '#C7CCD5',
    loopShadow: '#7D8391',
    cavityDark: '#5B616E',
    knotHighlight: '#EDEFF4',
    knotShadow: '#858B99',
    edgeStroke: 'rgba(92, 98, 110, 0.28)',
  },
  'sage-satin': {
    bandLight: '#A8B38E',
    bandMid: '#7D8B62',
    bandDark: '#556140',
    loopHighlight: '#B6C09D',
    loopMid: '#7C8A61',
    loopShadow: '#495536',
    cavityDark: '#353F25',
    knotHighlight: '#A7B28D',
    knotShadow: '#4B5738',
    edgeStroke: 'rgba(48, 58, 34, 0.34)',
  },
  'pearl-white': {
    bandLight: '#FFFFFF',
    bandMid: '#ECEEF2',
    bandDark: '#CFD4DC',
    loopHighlight: '#FFFFFF',
    loopMid: '#EAECEF',
    loopShadow: '#C2C7D0',
    cavityDark: '#9CA2AD',
    knotHighlight: '#FFFFFF',
    knotShadow: '#C6CBD4',
    edgeStroke: 'rgba(133, 138, 146, 0.32)',
  },
};

/**
 * Multi-layered SVG satin bow reconstructed from sculpted fabric paths.
 * Loops, central knot, horizontal wrap band, and trailing tails animate independently.
 */
export function SatinRibbonBow({ variant, state, className = '' }: SatinRibbonBowProps) {
  const uid = useId().replace(/:/g, '');
  const reducedMotion = useReducedMotion();
  const palette = RIBBON_PALETTES[variant];

  const isLoosening = state === 'loosening';
  const isReleased = state === 'released';
  const duration = reducedMotion ? 0 : isReleased ? 0.72 : 0.45;
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div
      className={`pointer-events-none select-none relative w-full ${className}`.trim()}
      data-ribbon-variant={variant}
      data-ribbon-state={state}
      aria-hidden="true"
    >
      {/* Horizontal Satin Wrap Band (parts slightly at center seam when released) */}
      <div className="relative w-full h-7 sm:h-8 flex items-center overflow-visible">
        <motion.div
          className="w-1/2 h-full origin-left"
          animate={
            isReleased
              ? { scaleX: 0.84, x: -16, opacity: 0 }
              : isLoosening
              ? { scaleX: 0.98, x: -2, opacity: 0.94 }
              : { scaleX: 1, x: 0, opacity: 1 }
          }
          transition={{ duration, ease }}
          style={{
            background: `linear-gradient(180deg, ${palette.bandLight} 0%, ${palette.bandMid} 44%, ${palette.bandDark} 86%, ${palette.bandMid} 100%)`,
            boxShadow: '0 4px 10px rgba(24, 22, 18, 0.16), inset 0 1px 0 rgba(255,255,255,0.45)',
          }}
        />
        <motion.div
          className="w-1/2 h-full origin-right"
          animate={
            isReleased
              ? { scaleX: 0.84, x: 16, opacity: 0 }
              : isLoosening
              ? { scaleX: 0.98, x: 2, opacity: 0.94 }
              : { scaleX: 1, x: 0, opacity: 1 }
          }
          transition={{ duration, ease }}
          style={{
            background: `linear-gradient(180deg, ${palette.bandLight} 0%, ${palette.bandMid} 44%, ${palette.bandDark} 86%, ${palette.bandMid} 100%)`,
            boxShadow: '0 4px 10px rgba(24, 22, 18, 0.16), inset 0 1px 0 rgba(255,255,255,0.45)',
          }}
        />
      </div>

      {/* Sculpted SVG Satin Bow (loops, knot, and tails move independently) */}
      <svg
        viewBox="0 0 360 220"
        className="w-[82%] max-w-[330px] h-auto mx-auto -mt-[46px] sm:-mt-[52px] overflow-visible drop-shadow-[0_10px_16px_rgba(24,20,16,0.22)]"
        fill="none"
      >
        <defs>
          <linearGradient id={`${uid}-loop-l`} x1="18" y1="30" x2="170" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.loopHighlight} />
            <stop offset="38%" stopColor={palette.loopMid} />
            <stop offset="78%" stopColor={palette.loopShadow} />
            <stop offset="100%" stopColor={palette.cavityDark} />
          </linearGradient>
          <linearGradient id={`${uid}-loop-r`} x1="342" y1="30" x2="190" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.loopHighlight} />
            <stop offset="38%" stopColor={palette.loopMid} />
            <stop offset="78%" stopColor={palette.loopShadow} />
            <stop offset="100%" stopColor={palette.cavityDark} />
          </linearGradient>
          <linearGradient id={`${uid}-fold-sheen`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id={`${uid}-tail-l`} x1="175" y1="78" x2="108" y2="205" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.loopShadow} />
            <stop offset="35%" stopColor={palette.loopHighlight} />
            <stop offset="75%" stopColor={palette.loopMid} />
            <stop offset="100%" stopColor={palette.loopShadow} />
          </linearGradient>
          <linearGradient id={`${uid}-tail-r`} x1="185" y1="78" x2="252" y2="205" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={palette.loopShadow} />
            <stop offset="35%" stopColor={palette.loopHighlight} />
            <stop offset="75%" stopColor={palette.loopMid} />
            <stop offset="100%" stopColor={palette.loopShadow} />
          </linearGradient>
          <radialGradient id={`${uid}-knot`} cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor={palette.knotHighlight} />
            <stop offset="55%" stopColor={palette.loopMid} />
            <stop offset="100%" stopColor={palette.knotShadow} />
          </radialGradient>
        </defs>

        {/* Left Ribbon Tail */}
        <motion.g
          data-ribbon-part="left-tail"
          style={{ originX: '170px', originY: '74px' }}
          animate={
            isReleased
              ? { x: -24, y: 120, rotate: -14, opacity: 0 }
              : isLoosening
              ? { x: -6, y: 12, rotate: -5, opacity: 0.96 }
              : { x: 0, y: 0, rotate: 0, opacity: 1 }
          }
          transition={{ duration: reducedMotion ? 0 : 0.72, ease }}
        >
          <path
            d="M 164 74 C 148 110, 124 152, 92 192 L 118 186 L 128 206 C 149 165, 166 118, 178 78 Z"
            fill={`url(#${uid}-tail-l)`}
            stroke={palette.edgeStroke}
            strokeWidth="0.9"
          />
          <path
            d="M 166 78 C 151 114, 130 153, 108 184"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Right Ribbon Tail */}
        <motion.g
          data-ribbon-part="right-tail"
          style={{ originX: '190px', originY: '74px' }}
          animate={
            isReleased
              ? { x: 24, y: 126, rotate: 14, opacity: 0 }
              : isLoosening
              ? { x: 6, y: 14, rotate: 5, opacity: 0.96 }
              : { x: 0, y: 0, rotate: 0, opacity: 1 }
          }
          transition={{ duration: reducedMotion ? 0 : 0.74, ease }}
        >
          <path
            d="M 196 74 C 212 112, 236 154, 268 194 L 242 187 L 232 208 C 211 167, 194 119, 182 78 Z"
            fill={`url(#${uid}-tail-r)`}
            stroke={palette.edgeStroke}
            strokeWidth="0.9"
          />
          <path
            d="M 193 78 C 209 115, 229 154, 251 186"
            stroke="rgba(255,255,255,0.38)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Left Bow Loop (outer silk fold + inner shadowed cavity + top pleat sheen) */}
        <motion.g
          data-ribbon-part="left-loop"
          style={{ originX: '172px', originY: '66px' }}
          animate={
            isReleased
              ? { x: -48, y: 24, rotate: -18, scaleX: 0.78, scaleY: 0.85, opacity: 0 }
              : isLoosening
              ? { x: -12, y: 4, rotate: -6, scaleX: 0.93, scaleY: 0.96, opacity: 1 }
              : { x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 }
          }
          transition={{ duration, ease }}
        >
          {/* Back inner loop shadow */}
          <path
            d="M 172 64 C 136 42, 68 16, 46 34 C 31 46, 36 86, 62 96 C 98 110, 146 84, 172 72 Z"
            fill={palette.cavityDark}
          />
          {/* Sculpted foreground pleated silk loop */}
          <path
            d="M 171 62 C 142 36, 72 18, 46 38 C 28 52, 34 86, 62 95 C 94 105, 144 82, 171 70 C 144 68, 102 74, 70 66 C 58 63, 56 50, 74 47 C 108 42, 148 54, 171 62 Z"
            fill={`url(#${uid}-loop-l)`}
            stroke={palette.edgeStroke}
            strokeWidth="0.9"
          />
          {/* Silk top-edge highlight crease */}
          <path
            d="M 164 60 C 132 41, 78 27, 52 43 C 42 49, 43 60, 56 64"
            stroke={`url(#${uid}-fold-sheen)`}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Pinch pleat shadow entering the knot */}
          <path
            d="M 169 65 C 146 61, 128 64, 114 69"
            stroke={palette.cavityDark}
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Right Bow Loop */}
        <motion.g
          data-ribbon-part="right-loop"
          style={{ originX: '188px', originY: '66px' }}
          animate={
            isReleased
              ? { x: 48, y: 24, rotate: 18, scaleX: 0.78, scaleY: 0.85, opacity: 0 }
              : isLoosening
              ? { x: 12, y: 4, rotate: 6, scaleX: 0.93, scaleY: 0.96, opacity: 1 }
              : { x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 }
          }
          transition={{ duration, ease }}
        >
          {/* Back inner loop shadow */}
          <path
            d="M 188 64 C 224 42, 292 16, 314 34 C 329 46, 324 86, 298 96 C 262 110, 214 84, 188 72 Z"
            fill={palette.cavityDark}
          />
          {/* Sculpted foreground pleated silk loop */}
          <path
            d="M 189 62 C 218 36, 288 18, 314 38 C 332 52, 326 86, 298 95 C 266 105, 216 82, 189 70 C 216 68, 258 74, 290 66 C 302 63, 304 50, 286 47 C 252 42, 212 54, 189 62 Z"
            fill={`url(#${uid}-loop-r)`}
            stroke={palette.edgeStroke}
            strokeWidth="0.9"
          />
          {/* Silk top-edge highlight crease */}
          <path
            d="M 196 60 C 228 41, 282 27, 308 43 C 318 49, 317 60, 304 64"
            stroke={`url(#${uid}-fold-sheen)`}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Pinch pleat shadow entering the knot */}
          <path
            d="M 191 65 C 214 61, 232 64, 246 69"
            stroke={palette.cavityDark}
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Central Gathered Knot */}
        <motion.g
          data-ribbon-part="central-knot"
          style={{ originX: '180px', originY: '66px' }}
          animate={
            isReleased
              ? { scale: 0.72, y: 18, opacity: 0 }
              : isLoosening
              ? { scale: 1.07, y: 2, opacity: 0.95 }
              : { scale: 1, y: 0, opacity: 1 }
          }
          transition={{ duration: reducedMotion ? 0 : 0.42, ease }}
        >
          <path
            d="M 167 54 C 171 49, 189 49, 193 54 C 197 61, 197 74, 192 80 C 187 84, 173 84, 168 80 C 163 74, 163 61, 167 54 Z"
            fill={`url(#${uid}-knot)`}
            stroke={palette.edgeStroke}
            strokeWidth="0.9"
          />
          {/* Subtle central knot vertical folds */}
          <path
            d="M 175 54 C 174 62, 174 71, 176 79"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M 185 55 C 186 63, 186 71, 184 79"
            stroke={palette.cavityDark}
            strokeOpacity="0.32"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
    </div>
  );
}
