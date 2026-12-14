'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { EventDesignEntity } from '@/lib/db/types';
import type { TemplateDefinition } from '@/lib/templates/types';
import { CanvasCardView } from '@/components/studio/canvas/CanvasCardView';

import { hasCustomAuthoredCanvas } from './BlueFloralCover';

export interface SageBotanicalCoverProps {
  template: TemplateDefinition;
  design?: Partial<EventDesignEntity>;
  celebrants: string;
  subtitle?: string;
  date?: string;
  city?: string;
  guestName?: string;
  showScrollCue?: boolean;
  onScrollCueClick?: () => void;
  className?: string;
}

function splitCoupleNames(celebrants: string): [string, string] | null {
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

/**
 * Ivory paper cover with sage & olive botanical branches framing an oval central
 * writing area with elegant script couple names and formal serif supporting copy.
 */
export function SageBotanicalCover({
  template,
  design,
  celebrants,
  subtitle,
  date,
  city,
  guestName,
  showScrollCue = false,
  onScrollCueClick,
  className = '',
}: SageBotanicalCoverProps) {
  const hasCanvasElements = hasCustomAuthoredCanvas(design);
  const couple = splitCoupleNames(celebrants);
  const headingFont = design?.typography?.headingFont || design?.fontFamily;

  if (hasCanvasElements) {
    return (
      <div className={`relative w-full h-full bg-[#F5F2E6] overflow-hidden ${className}`.trim()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/invitations/sage-gatefold/sage-botanical-frame.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-45"
          draggable={false}
        />
        <div className="relative z-10 w-full h-full">
          <CanvasCardView
            elements={design?.canvasElements}
            cardBackground={design?.palette?.cardBackground || template.palette.cardBackground}
            palette={design?.palette || template.palette}
            fit="fill-width"
            animateElements
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-[#F5F2E6] overflow-hidden flex items-center justify-center ${className}`.trim()}
      data-cover="sage-botanical"
    >
      {/* Subtle vertical sage watercolor edge stripes */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(160, 175, 143, 0.28) 0px, rgba(160, 175, 143, 0.28) 26px, transparent 26px, transparent 52px)',
        }}
      />

      {/* Hand-painted sage and olive botanical frame concentrated top and bottom */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/invitations/sage-gatefold/sage-botanical-frame.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover mix-blend-multiply pointer-events-none select-none"
        draggable={false}
      />

      {/* Oval central writing medallion with fine ornamental double border */}
      <div
        className="relative z-10 w-[68%] h-[62%] rounded-[50%] bg-[#ECEFE3]/92 px-5 py-7 sm:px-8 sm:py-10 flex items-center justify-center text-center shadow-[0_8px_24px_rgba(45,56,35,0.08)]"
        style={{
          border: '1px solid rgba(93, 110, 74, 0.36)',
        }}
      >
        <div
          className="w-full h-full rounded-[50%] px-3 py-4 flex flex-col items-center justify-center"
          style={{
            border: '1px solid rgba(93, 110, 74, 0.2)',
          }}
        >
          <p className="text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.22em] text-[#4C5C3E] font-medium max-w-[200px]">
            With all our love, we invite you
          </p>

          {guestName && (
            <p className="mt-1.5 font-serif italic text-[11px] sm:text-xs text-[#5E6D4E]">
              {guestName}
            </p>
          )}

          <div
            className="my-2.5 sm:my-3 text-[#2B3722]"
            style={{
              fontFamily: headingFont
                ? `"${headingFont}", var(--font-great-vibes), Georgia, serif`
                : 'var(--font-great-vibes), var(--font-playfair), Georgia, serif',
            }}
          >
            {couple ? (
              <h1 className="flex flex-col items-center leading-[1.08] font-normal">
                <span className="text-3xl sm:text-4xl lg:text-[44px]">
                  {couple[0]}
                </span>
                <span className="text-lg sm:text-xl text-[#667752] -my-0.5 font-serif italic">
                  &amp;
                </span>
                <span className="text-3xl sm:text-4xl lg:text-[44px]">
                  {couple[1]}
                </span>
              </h1>
            ) : (
              <h1 className="text-3xl sm:text-4xl font-normal leading-tight">
                {celebrants}
              </h1>
            )}
          </div>

          <p className="font-serif italic text-xs sm:text-sm text-[#4B5B3E]">
            {subtitle || 'We are getting married'}
          </p>

          {date && (
            <p className="mt-2.5 text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.2em] text-[#354429] font-medium">
              {date}
            </p>
          )}

          {city && (
            <p className="mt-0.5 text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#5B6B4D]">
              {city}
            </p>
          )}

          {showScrollCue && (
            <button
              type="button"
              onClick={onScrollCueClick}
              className="mt-3 inline-flex flex-col items-center gap-0.5 text-[8.5px] uppercase tracking-[0.24em] text-[#4C5C3E] hover:text-[#2B3722] transition-colors cursor-pointer"
            >
              <span>Scroll</span>
              <ChevronDown size={12} className="animate-bounce" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
