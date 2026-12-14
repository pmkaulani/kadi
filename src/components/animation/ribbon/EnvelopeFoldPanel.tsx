'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface EnvelopeFoldPanelProps {
  axis: 'x' | 'y';
  hinge: 'left' | 'right' | 'top' | 'bottom';
  isOpen: boolean;
  openAngleDeg: number;
  duration?: number;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  frontFace: React.ReactNode;
  backFace?: React.ReactNode;
  backFaceClassName?: string;
  backFaceStyle?: React.CSSProperties;
  zIndexClosed?: number;
  zIndexOpen?: number;
}

const HINGE_ORIGINS: Record<EnvelopeFoldPanelProps['hinge'], string> = {
  left: '0% 50%',
  right: '100% 50%',
  top: '50% 0%',
  bottom: '50% 100%',
};

/**
 * Physical 3D hinged panel with separate front and reverse faces.
 * Framer Motion owns the hinge rotation while CSS transform rules stay completely separate.
 */
export function EnvelopeFoldPanel({
  axis,
  hinge,
  isOpen,
  openAngleDeg,
  duration = 0.9,
  delay = 0,
  className = '',
  style,
  frontFace,
  backFace,
  backFaceClassName = '',
  backFaceStyle,
  zIndexClosed = 8,
  zIndexOpen = 2,
}: EnvelopeFoldPanelProps) {
  const reducedMotion = useReducedMotion();
  const origin = HINGE_ORIGINS[hinge];

  const animateTarget =
    axis === 'y'
      ? { rotateY: isOpen ? openAngleDeg : 0 }
      : { rotateX: isOpen ? openAngleDeg : 0 };

  const reverseTransform = axis === 'y' ? 'rotateY(180deg)' : 'rotateX(180deg)';

  return (
    <motion.div
      className={className}
      style={{
        ...style,
        transformOrigin: origin,
        transformStyle: 'preserve-3d',
        zIndex: isOpen ? zIndexOpen : zIndexClosed,
      }}
      initial={false}
      animate={animateTarget}
      transition={{
        duration: reducedMotion ? 0 : duration,
        delay: reducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Front (outer) face */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
        }}
      >
        {frontFace}
      </div>

      {/* Reverse (inner) face */}
      <div
        className={`absolute inset-0 w-full h-full ${backFaceClassName}`.trim()}
        style={{
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transform: reverseTransform,
          ...backFaceStyle,
        }}
      >
        {backFace}
      </div>
    </motion.div>
  );
}
