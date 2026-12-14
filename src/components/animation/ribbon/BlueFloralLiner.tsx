'use client';

import React from 'react';

export interface BlueFloralLinerProps {
  className?: string;
}

/**
 * Patterned blue-and-white watercolor botanical liner positioned inside the
 * tall portrait envelope cavity beneath the folds.
 */
export function BlueFloralLiner({ className = '' }: BlueFloralLinerProps) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#FAF6EE] ${className}`.trim()}
      data-liner="blue-floral"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/invitations/blue-floral/floral-border.webp"
        alt=""
        aria-hidden="true"
        className="w-full h-full object-cover select-none pointer-events-none"
        draggable={false}
      />
      {/* Recessed pocket shadow along interior walls */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow:
            'inset 0 12px 24px rgba(24, 34, 54, 0.14), inset 0 -10px 20px rgba(24, 34, 54, 0.1), inset 0 0 0 1px rgba(29, 53, 87, 0.16)',
        }}
      />
    </div>
  );
}
