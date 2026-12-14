'use client';

import React from 'react';

export interface SageBotanicalLinerProps {
  className?: string;
}

/**
 * Sage & olive botanical liner positioned behind the symmetrical gatefold doors.
 */
export function SageBotanicalLiner({ className = '' }: SageBotanicalLinerProps) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#F5F2E6] ${className}`.trim()}
      data-liner="sage-botanical"
    >
      {/* Subtle pale sage vertical stripes behind botanical frame */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(169, 183, 152, 0.24) 0px, rgba(169, 183, 152, 0.24) 22px, transparent 22px, transparent 44px)',
        }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/invitations/sage-gatefold/sage-botanical-frame.webp"
        alt=""
        aria-hidden="true"
        className="relative z-10 w-full h-full object-cover mix-blend-multiply select-none pointer-events-none"
        draggable={false}
      />
      {/* Soft inner shadow from folded gatefold walls */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          boxShadow:
            'inset 8px 0 18px rgba(42, 52, 34, 0.1), inset -8px 0 18px rgba(42, 52, 34, 0.1), inset 0 8px 18px rgba(42, 52, 34, 0.08)',
        }}
      />
    </div>
  );
}
