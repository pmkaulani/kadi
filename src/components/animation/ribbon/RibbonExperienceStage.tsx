'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { EventDesignEntity, EventEntity } from '@/lib/db/types';
import type { TemplateDefinition } from '@/lib/templates/types';
import type { AnimationPhase } from '@/components/animation/EnvelopeRenderer';
import { Logo } from '@/components/ui/Logo';
import {
  BLUE_FLORAL_TIMELINE,
  SAGE_GATEFOLD_TIMELINE,
  type BlueFloralPhase,
  type RibbonPhase,
  type SageGatefoldPhase,
  resolveOpeningExperienceConfig,
} from './timelines';
import { RibbonEnvelope } from './RibbonEnvelope';
import { EmbossedGatefoldEnvelope } from './EmbossedGatefoldEnvelope';
import { BlueFloralWebsite } from '@/components/invitations/ribbon/BlueFloralWebsite';
import { SageGatefoldWebsite } from '@/components/invitations/ribbon/SageGatefoldWebsite';

export interface RibbonExperienceStageProps {
  template: TemplateDefinition;
  event?: EventEntity;
  design?: Partial<EventDesignEntity>;
  guestToken?: string;
  guestName?: string;
  allowedPlusOnes?: number;
  visibleSections?: string[];
  audioUrl?: string;
  isDemo?: boolean;
  initialPhase?: AnimationPhase;
  onPhaseChange?: (phase: AnimationPhase) => void;
}

function mapRibbonPhaseToAnimationPhase(phase: RibbonPhase): AnimationPhase {
  switch (phase) {
    case 'closed':
      return 'closed';
    case 'ribbon-release':
      return 'seal-release';
    case 'folds-opening':
    case 'gatefold-opening':
    case 'liner-reveal':
      return 'flap-open';
    case 'card-emerging':
      return 'card-rising';
    case 'cover-settling':
      return 'settling';
    case 'site-transition':
      return 'settled';
  }
}

export function RibbonExperienceStage({
  template,
  event,
  design,
  guestToken,
  guestName,
  allowedPlusOnes,
  visibleSections,
  audioUrl,
  isDemo = false,
  initialPhase,
  onPhaseChange,
}: RibbonExperienceStageProps) {
  const reducedMotion = useReducedMotion();
  const openingConfig = useMemo(
    () => resolveOpeningExperienceConfig(template, design),
    [template, design]
  );
  const isGatefold = openingConfig.mechanism === 'sage-gatefold';

  const [phase, setPhase] = useState<RibbonPhase>(
    initialPhase === 'settled' ? 'site-transition' : 'closed'
  );
  const [musicPlaying, setMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRefs = useRef<number[]>([]);

  const resolvedEvent: EventEntity = useMemo(() => {
    if (event) return event;
    const sample = template.sampleData;
    return {
      id: `template-${template.id}`,
      hostId: 'kadi-demo-host',
      title: sample.title,
      subtitle: sample.subtitle,
      slug: `demo-${template.id}`,
      category: template.category,
      status: 'published',
      templateId: template.id,
      templateVersion: template.version,
      hosts: sample.hosts,
      celebrants: sample.celebrants,
      date: sample.date,
      time: sample.time,
      timezone: 'Africa/Nairobi',
      venue: sample.venue,
      city: sample.city,
      story: sample.story,
      heroImage: sample.heroImage,
      galleryImages: sample.galleryImages || [],
      rsvpDeadline: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }, [event, template]);

  const monogram = useMemo(() => {
    if (design?.sealMonogram && design.sealMonogram !== 'W&O') {
      return design.sealMonogram;
    }
    const celebrants = resolvedEvent.celebrants || '';
    const parts = celebrants.includes(' & ')
      ? celebrants.split(' & ')
      : celebrants.includes(' and ')
      ? celebrants.split(' and ')
      : null;
    if (parts && parts.length >= 2) {
      const a = parts[0].trim().charAt(0).toUpperCase();
      const b = parts[1].trim().charAt(0).toUpperCase();
      if (a && b) return `${a}&${b}`;
    }
    return template.seal.monogram || 'L&M';
  }, [design?.sealMonogram, resolvedEvent.celebrants, template.seal.monogram]);

  const clearTimers = useCallback(() => {
    timerRefs.current.forEach(window.clearTimeout);
    timerRefs.current = [];
  }, []);

  const updatePhase = useCallback(
    (next: RibbonPhase) => {
      setPhase(next);
      onPhaseChange?.(mapRibbonPhaseToAnimationPhase(next));
    },
    [onPhaseChange]
  );

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  useEffect(() => {
    const src = audioUrl || resolvedEvent.audioUrl;
    if (!src) return;
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'none';
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [audioUrl, resolvedEvent.audioUrl]);

  const toggleMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
      return;
    }
    try {
      await audio.play();
      setMusicPlaying(true);
    } catch {
      setMusicPlaying(false);
    }
  }, [musicPlaying]);

  const openEnvelope = useCallback(() => {
    if (phase !== 'closed') return;
    if (reducedMotion) {
      updatePhase('site-transition');
      return;
    }
    clearTimers();
    updatePhase('ribbon-release');

    const timeline = isGatefold ? SAGE_GATEFOLD_TIMELINE : BLUE_FLORAL_TIMELINE;
    timeline.forEach(({ phase: beatPhase, delayMs }) => {
      if (beatPhase === 'ribbon-release') return;
      timerRefs.current.push(
        window.setTimeout(() => {
          updatePhase(beatPhase);
        }, delayMs)
      );
    });
  }, [phase, reducedMotion, clearTimers, updatePhase, isGatefold]);

  const skipToDetails = useCallback(() => {
    clearTimers();
    updatePhase('site-transition');
  }, [clearTimers, updatePhase]);

  const replay = useCallback(() => {
    clearTimers();
    if (audioRef.current && musicPlaying) {
      audioRef.current.pause();
      setMusicPlaying(false);
    }
    updatePhase('closed');
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [clearTimers, musicPlaying, updatePhase, reducedMotion]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && phase !== 'closed' && phase !== 'site-transition') {
        skipToDetails();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase, skipToDetails]);

  const hasAudio = Boolean(audioUrl || resolvedEvent.audioUrl);

  if (phase === 'site-transition') {
    return (
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.45 }}
        className="w-full"
      >
        {isGatefold ? (
          <SageGatefoldWebsite
            template={template}
            event={resolvedEvent}
            design={design}
            monogram={monogram}
            guestToken={guestToken}
            guestName={guestName}
            allowedPlusOnes={allowedPlusOnes}
            previewMode={isDemo}
            visibleSections={visibleSections}
            hasAudio={hasAudio}
            musicPlaying={musicPlaying}
            onToggleMusic={toggleMusic}
            onReplay={replay}
          />
        ) : (
          <BlueFloralWebsite
            template={template}
            event={resolvedEvent}
            design={design}
            monogram={monogram}
            guestToken={guestToken}
            guestName={guestName}
            allowedPlusOnes={allowedPlusOnes}
            previewMode={isDemo}
            visibleSections={visibleSections}
            hasAudio={hasAudio}
            musicPlaying={musicPlaying}
            onToggleMusic={toggleMusic}
            onReplay={replay}
          />
        )}
      </motion.div>
    );
  }

  return (
    <div
      className="min-h-[100svh] flex flex-col justify-between relative overflow-x-clip"
      style={{
        backgroundColor: isGatefold ? '#EAE4D6' : '#EDE6D8',
        backgroundImage: isGatefold
          ? 'radial-gradient(circle at 50% 42%, #F6F1E6 0%, #E7DFCE 76%)'
          : 'radial-gradient(circle at 50% 42%, #FAF6EE 0%, #EAE1D0 76%)',
      }}
      data-ribbon-stage={openingConfig.mechanism}
      data-phase={phase}
    >
      {/* Top quiet control bar */}
      <div className="w-full px-5 sm:px-8 py-4 flex items-center justify-between z-20">
        <Logo size="sm" color={isGatefold ? '#4A5A3A' : '#2C4770'} />
        <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.16em]">
          {hasAudio && (
            <button
              type="button"
              onClick={toggleMusic}
              aria-label={musicPlaying ? 'Pause invitation music' : 'Play invitation music'}
              className="inline-flex items-center gap-1.5 text-[#4A463E] hover:opacity-75 cursor-pointer"
            >
              {musicPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span className="hidden sm:inline">{musicPlaying ? 'Music on' : 'Music off'}</span>
            </button>
          )}
          {phase !== 'closed' ? (
            <button
              type="button"
              onClick={skipToDetails}
              className="inline-flex items-center gap-1 border-b border-current pb-0.5 text-[#3A3730] hover:opacity-75 cursor-pointer"
            >
              <span>Skip intro</span>
              <ChevronRight size={13} />
            </button>
          ) : (
            <button
              type="button"
              onClick={skipToDetails}
              className="inline-flex items-center gap-1 text-[#635D52] hover:text-[#2A2822] transition-colors cursor-pointer"
            >
              <span>Go to details</span>
              <ChevronRight size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Centered Portrait Envelope Stage */}
      <section
        aria-label="Open your sealed ribbon wedding invitation"
        className="flex-1 flex flex-col items-center justify-center px-4 py-6 sm:py-10"
      >
        {isGatefold ? (
          <EmbossedGatefoldEnvelope
            phase={phase as SageGatefoldPhase}
            template={template}
            design={design}
            celebrants={resolvedEvent.celebrants}
            subtitle={resolvedEvent.subtitle}
            date={resolvedEvent.date}
            city={resolvedEvent.city}
            guestName={guestName}
            onOpen={openEnvelope}
          />
        ) : (
          <RibbonEnvelope
            phase={phase as BlueFloralPhase}
            template={template}
            design={design}
            celebrants={resolvedEvent.celebrants}
            hosts={resolvedEvent.hosts}
            subtitle={resolvedEvent.subtitle}
            date={resolvedEvent.date}
            city={resolvedEvent.city}
            guestName={guestName}
            onOpen={openEnvelope}
          />
        )}

        <div className="mt-7 h-5 text-center" aria-live="polite">
          {phase !== 'closed' && (
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#615B50]">
              Opening your invitation…
            </span>
          )}
        </div>
      </section>

      {/* Quiet Footer */}
      <div className="w-full px-6 py-4 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#787166]">
        <span>Designed to be opened</span>
        {phase !== 'closed' ? (
          <button
            type="button"
            onClick={replay}
            className="inline-flex items-center gap-1 hover:text-[#2A2822] cursor-pointer"
          >
            <RotateCcw size={11} />
            <span>Restart</span>
          </button>
        ) : (
          <span>{isDemo ? 'Live Preview' : 'A Kadi Invitation'}</span>
        )}
      </div>
    </div>
  );
}
