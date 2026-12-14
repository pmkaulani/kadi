'use client';

import React, { useState } from 'react';
import { Share2, Calendar, Check, ArrowUp } from 'lucide-react';

export interface WeddingClosingProps {
  variant: 'blue-floral' | 'sage-gatefold';
  monogram: string;
  celebrants: string;
  eventDate: string;
  eventTitle: string;
  location: string;
  onReplay?: () => void;
}

export function WeddingClosing({
  variant,
  monogram,
  celebrants,
  eventDate,
  eventTitle,
  location,
  onReplay,
}: WeddingClosingProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (navigator.share) {
        await navigator.share({
          title: eventTitle,
          text: `You're invited to celebrate ${celebrants}`,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Ignore cancelled share sheet
    }
  };

  const handleAddToCalendar = () => {
    const title = encodeURIComponent(eventTitle);
    const loc = encodeURIComponent(location);
    const details = encodeURIComponent(`Wedding celebration of ${celebrants}`);
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${loc}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isSage = variant === 'sage-gatefold';

  return (
    <footer
      id="ribbon-closing"
      className="w-full py-14 sm:py-20 px-4 sm:px-6 text-center"
      style={
        isSage
          ? {
              backgroundColor: '#F6F3E8',
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(164, 179, 146, 0.34) 0px, rgba(164, 179, 146, 0.34) 24px, rgba(246, 243, 232, 0.9) 24px, rgba(246, 243, 232, 0.9) 48px)',
            }
          : { backgroundColor: '#FAF6EE' }
      }
    >
      <div
        className={`max-w-md mx-auto px-6 py-10 sm:px-8 sm:py-12 ${
          isSage
            ? 'bg-[#FAF8F0] shadow-[0_12px_28px_rgba(45,56,35,0.08)]'
            : ''
        }`}
        style={
          isSage
            ? {
                border: '2px solid #72845C',
                borderRadius: '26px',
                boxShadow:
                  '0 12px 28px rgba(45, 56, 35, 0.08), inset 0 0 0 4px #FAF8F0, inset 0 0 0 5px rgba(114, 132, 92, 0.5)',
              }
            : undefined
        }
      >
        {/* Circular Monogram Crest */}
        <div
          className="w-14 h-14 mx-auto rounded-full flex items-center justify-center font-serif italic text-base tracking-wider"
          style={{
            border: isSage
              ? '1px solid rgba(93, 110, 74, 0.4)'
              : '1px solid rgba(27, 49, 86, 0.35)',
            color: isSage ? '#2D3924' : '#1A2F52',
          }}
        >
          {monogram.replace(/\s+/g, '')}
        </div>

        <p
          className="mt-6 text-lg sm:text-xl"
          style={{
            fontFamily: 'var(--font-great-vibes), var(--font-playfair), Georgia, serif',
            color: isSage ? '#5B6B4A' : '#4A6288',
          }}
        >
          With love
        </p>

        <h2
          className="mt-1.5 text-3xl sm:text-4xl font-normal tracking-tight"
          style={{
            fontFamily: isSage
              ? 'var(--font-great-vibes), var(--font-playfair), Georgia, serif'
              : 'var(--font-playfair), Georgia, serif',
            color: isSage ? '#2D3924' : '#1A2F52',
          }}
        >
          {celebrants}
        </h2>

        <p
          className="mt-3 text-[11px] uppercase tracking-[0.26em]"
          style={{ color: isSage ? '#5B6B4A' : '#47618A' }}
        >
          {eventDate}
        </p>

        <div
          className="w-14 h-px mx-auto my-6"
          style={{
            backgroundColor: isSage ? 'rgba(93, 110, 74, 0.28)' : 'rgba(27, 49, 86, 0.22)',
          }}
        />

        {/* Functional Actions */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-[11px] uppercase tracking-[0.16em] font-medium transition-opacity hover:opacity-90 cursor-pointer"
            style={{
              backgroundColor: isSage ? '#1E3323' : '#1B3156',
              color: '#FAF8F0',
            }}
          >
            {copied ? <Check size={13} /> : <Share2 size={13} />}
            <span>{copied ? 'Copied' : 'Share'}</span>
          </button>

          <button
            type="button"
            onClick={handleAddToCalendar}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-[11px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer"
            style={{
              border: isSage ? '1px solid rgba(93,110,74,0.4)' : '1px solid rgba(27,49,86,0.35)',
              color: isSage ? '#2D3924' : '#1A2F52',
            }}
          >
            <Calendar size={13} />
            <span>Save Date</span>
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-5 text-[11px] uppercase tracking-[0.16em]">
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 hover:opacity-75 transition-opacity cursor-pointer"
            style={{ color: isSage ? '#5B6B4A' : '#4A6288' }}
          >
            <span>Top</span>
            <ArrowUp size={12} />
          </button>
          {onReplay && (
            <button
              type="button"
              onClick={onReplay}
              className="hover:opacity-75 transition-opacity cursor-pointer"
              style={{ color: isSage ? '#5B6B4A' : '#4A6288' }}
            >
              Replay envelope
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
