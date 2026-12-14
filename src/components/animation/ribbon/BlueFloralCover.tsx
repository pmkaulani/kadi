'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { EventDesignEntity } from '@/lib/db/types';
import type { TemplateDefinition } from '@/lib/templates/types';
import { CanvasCardView } from '@/components/studio/canvas/CanvasCardView';

export interface BlueFloralCoverProps {
  template: TemplateDefinition;
  design?: Partial<EventDesignEntity>;
  celebrants: string;
  hosts?: string;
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

const AUTO_CANVAS_ELEMENT_IDS = new Set([
  'photo-hero',
  'photo-secondary',
  'shape-photo-frame',
  'text-hosts',
  'text-request',
  'text-title',
  'text-date',
  'text-venue',
  'rule-rsvp',
  'text-rsvp',
  'rule-remembrance',
  'text-remembrance',
  'sticker-motif',
]);

export function hasCustomAuthoredCanvas(design?: Partial<EventDesignEntity>): boolean {
  const elems = design?.canvasElements;
  if (!elems || elems.length === 0) return false;
  return elems.some((el) => !AUTO_CANVAS_ELEMENT_IDS.has(el.id));
}

/**
 * Portrait ivory & blue watercolor floral cover with generous central negative space,
 * fine double rectangular border, and restrained serif typography.
 */
export function BlueFloralCover({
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
}: BlueFloralCoverProps) {
  const hasCanvasElements = hasCustomAuthoredCanvas(design);
  const couple = splitCoupleNames(celebrants);
  const headingFont = design?.typography?.headingFont || design?.fontFamily;

  if (hasCanvasElements) {
    return (
      <div className={`relative w-full h-full bg-[#FAF6EE] overflow-hidden ${className}`.trim()}>
        {/* Watercolor border surrounding host-authored canvas */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/invitations/blue-floral/floral-border.webp"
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
      className={`relative w-full h-full bg-[#FAF6EE] overflow-hidden flex items-center justify-center ${className}`.trim()}
      data-cover="blue-floral"
    >
      {/* Lush watercolor floral border concentrated around all four edges */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/invitations/blue-floral/floral-border.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        draggable={false}
      />

      {/* Clean ivory central panel with fine double rectangular border */}
      <div
        className="relative z-10 w-[56%] min-h-[55%] bg-[#FAF6EE]/96 px-4 py-6 sm:px-7 sm:py-9 flex flex-col items-center justify-center text-center shadow-[0_6px_22px_rgba(25,40,68,0.08)]"
        style={{
          border: '1px solid rgba(35, 62, 102, 0.34)',
        }}
      >
        <div
          className="w-full h-full flex flex-col items-center justify-center px-2 py-3 sm:px-4 sm:py-5"
          style={{
            border: '1px solid rgba(35, 62, 102, 0.18)',
          }}
        >
          <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-[#354E73] font-medium leading-relaxed">
            {subtitle || 'With all our love we invite you'}
          </p>

          {guestName && (
            <p className="mt-2 font-serif italic text-xs sm:text-sm text-[#4A6288]">
              {guestName}
            </p>
          )}

          <div
            className="my-3 sm:my-4 text-[#1A2F52]"
            style={{
              fontFamily: headingFont
                ? `"${headingFont}", var(--font-playfair), Georgia, serif`
                : 'var(--font-playfair), Georgia, serif',
            }}
          >
            {couple ? (
              <h1 className="flex flex-col items-center leading-[1.06] font-normal">
                <span className="text-3xl sm:text-4xl lg:text-[42px] tracking-tight">
                  {couple[0]}
                </span>
                <span className="my-0.5 text-lg sm:text-xl italic text-[#47648E]">
                  &amp;
                </span>
                <span className="text-3xl sm:text-4xl lg:text-[42px] tracking-tight">
                  {couple[1]}
                </span>
              </h1>
            ) : (
              <h1 className="text-3xl sm:text-4xl tracking-tight font-normal leading-tight">
                {celebrants}
              </h1>
            )}
          </div>

          {date && (
            <p className="text-[11px] sm:text-xs tracking-[0.26em] text-[#29436C] font-medium uppercase">
              {date}
            </p>
          )}

          {city && (
            <p className="mt-1.5 font-serif italic text-xs sm:text-sm text-[#4C658B]">
              {city}
            </p>
          )}

          {showScrollCue && (
            <button
              type="button"
              onClick={onScrollCueClick}
              className="mt-5 inline-flex flex-col items-center gap-1 text-[9px] uppercase tracking-[0.28em] text-[#35517A] hover:text-[#1A2F52] transition-colors cursor-pointer"
            >
              <span>Scroll</span>
              <ChevronDown size={13} className="animate-bounce" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
