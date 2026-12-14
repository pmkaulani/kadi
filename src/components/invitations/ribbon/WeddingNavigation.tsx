'use client';

import React, { useEffect, useState } from 'react';
import { Menu, X, RotateCcw, Share2, Check, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export interface WeddingNavigationProps {
  variant: 'blue-floral' | 'sage-gatefold';
  monogram: string;
  celebrants: string;
  hasAudio?: boolean;
  musicPlaying?: boolean;
  onToggleMusic?: () => void;
  onReplay?: () => void;
  onShare?: () => void;
  copied?: boolean;
}

const THEME_TOKENS = {
  'blue-floral': {
    headerBg: '#1B3156',
    headerText: '#F8F5EE',
    headerBorder: 'rgba(248, 245, 238, 0.22)',
    drawerBg: '#172A4A',
    bottomBg: 'rgba(250, 246, 238, 0.96)',
    bottomBorder: 'rgba(27, 49, 86, 0.14)',
    bottomText: '#586A87',
    bottomActive: '#1B3156',
    giftsLabel: 'GIFT LIST',
  },
  'sage-gatefold': {
    headerBg: '#1E3323',
    headerText: '#F5F2E6',
    headerBorder: 'rgba(245, 242, 230, 0.24)',
    drawerBg: '#18291C',
    bottomBg: 'rgba(247, 244, 233, 0.96)',
    bottomBorder: 'rgba(63, 81, 56, 0.16)',
    bottomText: '#6F7B64',
    bottomActive: '#2A3A24',
    giftsLabel: 'GIFTS',
  },
} as const;

function scrollToTarget(id: string, reducedMotion: boolean | null) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  } else if (id === 'ribbon-home') {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }
}

export function WeddingTopBar({
  variant,
  monogram,
  celebrants,
  onReplay,
  onShare,
  copied = false,
}: WeddingNavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const tokens = THEME_TOKENS[variant];

  const drawerLinks = [
    { label: 'Cover & Introduction', targetId: 'ribbon-home' },
    { label: 'Countdown', targetId: 'ribbon-countdown' },
    { label: 'Location & Directions', targetId: 'ribbon-location' },
    { label: 'Wedding Schedule', targetId: 'ribbon-schedule' },
    { label: 'Dress Code', targetId: 'ribbon-dress-code' },
    { label: 'Gift List', targetId: 'ribbon-gifts' },
    { label: 'RSVP', targetId: 'rsvp-section' },
    { label: 'Frequently Asked Questions', targetId: 'ribbon-faq' },
  ];

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full px-4 sm:px-6 py-2.5 flex items-center justify-between shadow-sm"
        style={{
          backgroundColor: tokens.headerBg,
          color: tokens.headerText,
        }}
      >
        <button
          type="button"
          onClick={() => scrollToTarget('ribbon-home', reducedMotion)}
          aria-label={`${celebrants} — scroll to top`}
          className="w-10 h-10 rounded-full flex items-center justify-center font-serif italic text-xs tracking-wider cursor-pointer transition-transform active:scale-95"
          style={{
            border: `1px solid ${tokens.headerBorder}`,
            color: tokens.headerText,
          }}
        >
          {monogram.replace(/\s+/g, '')}
        </button>

        <div className="flex items-center gap-2">
          {onReplay && (
            <button
              type="button"
              onClick={onReplay}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] opacity-85 hover:opacity-100 transition-opacity cursor-pointer"
              style={{ color: tokens.headerText }}
            >
              <RotateCcw size={13} />
              <span>Replay</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="w-10 h-10 flex items-center justify-center rounded-sm hover:bg-white/10 transition-colors cursor-pointer"
            style={{ color: tokens.headerText }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Wedding sections navigation"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="sticky top-[60px] z-30 w-full px-5 py-4 shadow-md"
            style={{
              backgroundColor: tokens.drawerBg,
              color: tokens.headerText,
              borderTop: `1px solid ${tokens.headerBorder}`,
            }}
          >
            <div className="max-w-xl mx-auto grid grid-cols-2 gap-x-4 gap-y-2">
              {drawerLinks.map((item) => (
                <button
                  key={item.targetId}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    scrollToTarget(item.targetId, reducedMotion);
                  }}
                  className="text-left py-2 text-xs sm:text-sm font-serif tracking-wide hover:opacity-80 transition-opacity cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div
              className="max-w-xl mx-auto mt-3 pt-3 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.16em]"
              style={{ borderTop: `1px solid ${tokens.headerBorder}` }}
            >
              {onReplay && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onReplay();
                  }}
                  className="inline-flex items-center gap-1.5 py-1.5 hover:opacity-80 cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>Replay opening</span>
                </button>
              )}
              {onShare && (
                <button
                  type="button"
                  onClick={onShare}
                  className="inline-flex items-center gap-1.5 py-1.5 hover:opacity-80 cursor-pointer"
                >
                  {copied ? <Check size={13} /> : <Share2 size={13} />}
                  <span>{copied ? 'Link copied' : 'Share invitation'}</span>
                </button>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

export function WeddingBottomBar({
  variant,
  hasAudio = false,
  musicPlaying = false,
  onToggleMusic,
}: Pick<
  WeddingNavigationProps,
  'variant' | 'hasAudio' | 'musicPlaying' | 'onToggleMusic'
>) {
  const [activeNav, setActiveNav] = useState<'home' | 'location' | 'gifts' | 'rsvp'>('home');
  const reducedMotion = useReducedMotion();
  const tokens = THEME_TOKENS[variant];

  useEffect(() => {
    const sections: Array<{ id: string; key: 'home' | 'location' | 'gifts' | 'rsvp' }> = [
      { id: 'ribbon-home', key: 'home' },
      { id: 'ribbon-location', key: 'location' },
      { id: 'ribbon-gifts', key: 'gifts' },
      { id: 'rsvp-section', key: 'rsvp' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sections.find((s) => s.id === entry.target.id);
            if (match) setActiveNav(match.key);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navItems: Array<{ label: string; targetId: string; key: 'home' | 'location' | 'gifts' | 'rsvp' }> = [
    { label: 'HOME', targetId: 'ribbon-home', key: 'home' },
    { label: 'LOCATION', targetId: 'ribbon-location', key: 'location' },
    { label: tokens.giftsLabel, targetId: 'ribbon-gifts', key: 'gifts' },
    { label: 'RSVP', targetId: 'rsvp-section', key: 'rsvp' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 w-full">
      {hasAudio && onToggleMusic && (
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={musicPlaying ? 'Pause wedding music' : 'Play wedding music'}
          className="absolute left-3 -top-13 w-10 h-10 rounded-full flex items-center justify-center shadow-md backdrop-blur-sm transition-transform active:scale-95 cursor-pointer"
          style={{
            top: '-52px',
            backgroundColor: tokens.bottomBg,
            color: tokens.bottomActive,
            border: `1px solid ${tokens.bottomBorder}`,
          }}
        >
          {musicPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      )}

      <nav
        aria-label="Quick section navigation"
        className="w-full backdrop-blur-md"
        style={{
          backgroundColor: tokens.bottomBg,
          borderTop: `1px solid ${tokens.bottomBorder}`,
        }}
      >
        <div className="max-w-xl mx-auto grid grid-cols-4">
          {navItems.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setActiveNav(item.key);
                  scrollToTarget(item.targetId, reducedMotion);
                }}
                className="relative py-3 min-h-[44px] flex items-center justify-center text-[10px] sm:text-[11px] font-medium tracking-[0.18em] uppercase transition-colors cursor-pointer"
                style={{
                  color: isActive ? tokens.bottomActive : tokens.bottomText,
                }}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className="absolute bottom-1.5 w-8 h-[1.5px]"
                    style={{ backgroundColor: tokens.bottomActive }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function WeddingNavigation(props: WeddingNavigationProps) {
  return <WeddingTopBar {...props} />;
}
