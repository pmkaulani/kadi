'use client';

import React from 'react';

export interface JourneyIllustrationProps {
  index: number;
  className?: string;
}

/**
 * Delicate silver-ink line-art illustrations accompanying "Our Journey" milestones.
 */
export function JourneyIllustration({ index, className = '' }: JourneyIllustrationProps) {
  const variant = index % 4;

  if (variant === 0) {
    // White botanical bouquet tied with silver ribbon
    return (
      <svg viewBox="0 0 90 96" className={className} fill="none" aria-hidden="true">
        <path d="M45 48 L36 82 M45 48 L45 84 M45 48 L54 82" stroke="#858A92" strokeWidth="1.1" />
        <path d="M36 52 C28 48, 26 42, 34 38 C38 40, 40 46, 36 52 Z" fill="#E8E9ED" stroke="#858A92" strokeWidth="1" />
        <path d="M54 52 C62 48, 64 42, 56 38 C52 40, 50 46, 54 52 Z" fill="#E8E9ED" stroke="#858A92" strokeWidth="1" />
        <circle cx="45" cy="30" r="8" fill="#FEFDFC" stroke="#858A92" strokeWidth="1.1" />
        <circle cx="34" cy="36" r="6.5" fill="#F4F5F7" stroke="#858A92" strokeWidth="1" />
        <circle cx="56" cy="36" r="6.5" fill="#F4F5F7" stroke="#858A92" strokeWidth="1" />
        <circle cx="45" cy="43" r="6" fill="#FFFFFF" stroke="#858A92" strokeWidth="1" />
        <path d="M39 58 Q45 62 51 58" stroke="#858A92" strokeWidth="1.4" />
        <path d="M42 60 L37 72 M48 60 L53 72" stroke="#858A92" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 1) {
    // Classic vintage open-top car
    return (
      <svg viewBox="0 0 100 80" className={className} fill="none" aria-hidden="true">
        <path
          d="M16 48 L22 34 C25 28, 34 26, 48 26 L64 26 C72 26, 78 34, 84 42 L88 48 Z"
          fill="#F4F5F8"
          stroke="#858A92"
          strokeWidth="1.2"
        />
        <path d="M36 26 L40 16 L60 16 L64 26" stroke="#858A92" strokeWidth="1" />
        <circle cx="30" cy="52" r="8" fill="#FEFDFC" stroke="#858A92" strokeWidth="1.3" />
        <circle cx="30" cy="52" r="3" fill="#C8CACE" />
        <circle cx="72" cy="52" r="8" fill="#FEFDFC" stroke="#858A92" strokeWidth="1.3" />
        <circle cx="72" cy="52" r="3" fill="#C8CACE" />
        <line x1="12" y1="62" x2="90" y2="62" stroke="#D8DADF" strokeWidth="1" />
      </svg>
    );
  }

  if (variant === 2) {
    // Open velvet ring box with diamond solitaire
    return (
      <svg viewBox="0 0 90 90" className={className} fill="none" aria-hidden="true">
        <path d="M26 24 C26 16, 64 16, 64 24 L62 46 L28 46 Z" fill="#E8E9ED" stroke="#858A92" strokeWidth="1.1" />
        <rect x="24" y="46" width="42" height="24" rx="3" fill="#F8F7F5" stroke="#858A92" strokeWidth="1.2" />
        <circle cx="45" cy="44" r="9" stroke="#858A92" strokeWidth="1.5" />
        <polygon points="45,30 50,35 45,39 40,35" fill="#FFFFFF" stroke="#858A92" strokeWidth="1" />
      </svg>
    );
  }

  // Floral ceremony arch
  return (
    <svg viewBox="0 0 90 96" className={className} fill="none" aria-hidden="true">
      <path d="M24 80 L24 38 C24 18, 66 18, 66 38 L66 80" stroke="#858A92" strokeWidth="1.4" />
      <path d="M30 80 L30 40 C30 24, 60 24, 60 40 L60 80" stroke="#C8CACE" strokeWidth="1" />
      <circle cx="30" cy="24" r="5" fill="#FEFDFC" stroke="#858A92" strokeWidth="0.9" />
      <circle cx="45" cy="19" r="6" fill="#FFFFFF" stroke="#858A92" strokeWidth="0.9" />
      <circle cx="60" cy="24" r="5" fill="#FEFDFC" stroke="#858A92" strokeWidth="0.9" />
      <line x1="16" y1="80" x2="74" y2="80" stroke="#858A92" strokeWidth="1.2" />
    </svg>
  );
}
