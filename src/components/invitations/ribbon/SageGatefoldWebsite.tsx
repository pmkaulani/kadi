'use client';

import React, { useMemo, useState } from 'react';
import { ChevronDown, Copy, Check, ExternalLink, MapPin } from 'lucide-react';
import type { EventDesignEntity, EventEntity } from '@/lib/db/types';
import type { TemplateDefinition } from '@/lib/templates/types';
import {
  extractVenuesFromEvent,
  getGoogleMapsDirectionsUrl,
  getSafeOpenStreetMapEmbedUrl,
} from '@/lib/maps';
import { RSVPSection } from '@/components/invitations/RSVPSection';
import { RegistrySection } from '@/components/invitations/RegistrySection';
import { SageBotanicalCover } from '@/components/animation/ribbon/SageBotanicalCover';
import { WeddingTopBar, WeddingBottomBar } from './WeddingNavigation';
import { WeddingCountdown } from './WeddingCountdown';
import { WeddingClosing } from './WeddingClosing';
import type { RibbonWebsiteProps } from './BlueFloralWebsite';

function SageBowAccent({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 86" className={`w-28 h-auto mx-auto select-none ${className}`} fill="none" aria-hidden="true">
      <path d="M84 36 C60 14, 24 14, 26 36 C28 52, 62 48, 84 40 Z" fill="#90A077" stroke="#4D5C3B" strokeWidth="1.2" />
      <path d="M96 36 C120 14, 156 14, 154 36 C152 52, 118 48, 96 40 Z" fill="#90A077" stroke="#4D5C3B" strokeWidth="1.2" />
      <path d="M85 42 L66 78 L80 72 Z" fill="#7D8D65" stroke="#4D5C3B" strokeWidth="1.1" />
      <path d="M95 42 L114 78 L100 72 Z" fill="#7D8D65" stroke="#4D5C3B" strokeWidth="1.1" />
      <circle cx="90" cy="38" r="6" fill="#A5B48D" stroke="#4D5C3B" strokeWidth="1.2" />
    </svg>
  );
}

function TimelineMilestoneIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 80 70" className="w-14 h-12 mx-auto text-[#556642]" fill="none" aria-hidden="true">
        <path d="M22 18 L34 18 L30 34 C29 38, 25 38, 24 34 Z" fill="#E3E9D8" stroke="currentColor" strokeWidth="1.2" />
        <path d="M27 37 L27 54 M21 54 L33 54" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M46 22 L58 22 L54 38 C53 42, 49 42, 48 38 Z" fill="#E3E9D8" stroke="currentColor" strokeWidth="1.2" />
        <path d="M51 41 L51 56 M45 56 L57 56" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 80 76" className="w-14 h-14 mx-auto text-[#556642]" fill="none" aria-hidden="true">
        <path d="M22 60 L22 30 C22 14, 58 14, 58 30 L58 60" stroke="currentColor" strokeWidth="1.4" />
        <path d="M28 60 L28 32 C28 20, 52 20, 52 32 L52 60" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="40" cy="18" r="5" fill="#9CAF84" stroke="currentColor" strokeWidth="1" />
        <path d="M16 60 L64 60" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 86 70" className="w-16 h-12 mx-auto text-[#556642]" fill="none" aria-hidden="true">
      <ellipse cx="43" cy="40" rx="28" ry="8" fill="#E6ECDC" stroke="currentColor" strokeWidth="1.2" />
      <path d="M20 42 L20 58 M66 42 L66 58 M43 48 L43 58" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M43 24 L43 38" stroke="currentColor" strokeWidth="1.2" />
      <path d="M43 17 C40 21, 46 21, 43 17 Z" fill="#C9A86A" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

function DoveEnvelopeIllustration() {
  return (
    <svg viewBox="0 0 120 76" className="w-20 h-auto mx-auto text-[#556642] select-none" fill="none" aria-hidden="true">
      <path
        d="M28 44 C36 28, 52 24, 66 32 C76 20, 92 14, 100 18 C92 26, 86 34, 80 42 C90 44, 96 48, 98 52 C82 54, 68 52, 56 48 C44 54, 30 54, 20 48 Z"
        fill="#E9EFE0"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect x="46" y="45" width="22" height="15" rx="1" fill="#FAF8F0" stroke="currentColor" strokeWidth="1.1" />
      <path d="M46 45 L57 54 L68 45" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function SageGatefoldWebsite({
  template,
  event,
  design,
  monogram,
  guestToken,
  guestName,
  allowedPlusOnes,
  previewMode = false,
  visibleSections,
  hasAudio = false,
  musicPlaying = false,
  onToggleMusic,
  onReplay,
}: RibbonWebsiteProps) {
  const [showGiftDetails, setShowGiftDetails] = useState(false);
  const [copiedGift, setCopiedGift] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copiedShare, setCopiedShare] = useState(false);

  const visibleSet = useMemo(
    () => (visibleSections ? new Set(visibleSections) : null),
    [visibleSections]
  );
  const isSectionVisible = (key: string) => !visibleSet || visibleSet.has(key);

  const venues = useMemo(() => extractVenuesFromEvent(event), [event]);
  const schedule = event.programmeSchedule?.length
    ? event.programmeSchedule
    : [
        {
          time: '15:30',
          title: 'Guest arrival',
          description: 'Welcome aperitivo in the villa garden.',
        },
        {
          time: '16:00',
          title: 'Civil ceremony',
          description: 'The ceremony will take place in the garden court.',
        },
        {
          time: '18:30',
          title: 'Dinner & celebrations',
          description: 'Lakeside dinner with live music.',
        },
      ];

  const dressColors = event.ceremonyDetails?.dressCodeColors?.length
    ? event.ceremonyDetails.dressCodeColors
    : ['#B97D86', '#E5C5C8', '#6B7D56', '#F4EDE0'];

  const faqs = event.faqItems?.length
    ? event.faqItems
    : [
        {
          question: 'Can I bring a plus one?',
          answer:
            'Please refer to your invitation envelope and RSVP form for your reserved guest count.',
        },
        {
          question: 'Where can I stay nearby?',
          answer:
            'Several boutique hotels and garden villas are within a 10-minute drive of the venue.',
        },
      ];

  const copyGiftAccount = async () => {
    const val = event.mpesaNumber || '';
    if (!val) return;
    try {
      await navigator.clipboard.writeText(val);
      setCopiedGift(true);
      window.setTimeout(() => setCopiedGift(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (navigator.share) {
        await navigator.share({ title: event.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopiedShare(true);
        window.setTimeout(() => setCopiedShare(false), 2200);
      }
    } catch {
      // Cancelled
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#F7F4EA] text-[#2D3924]"
      data-website-theme="sage-embossed-gatefold"
    >
      {/* Top Forest-Green Header + Compact Bottom Navigation (Home, Location, Gifts, RSVP) */}
      <WeddingTopBar
        variant="sage-gatefold"
        monogram={monogram}
        celebrants={event.celebrants}
        hasAudio={hasAudio}
        musicPlaying={musicPlaying}
        onToggleMusic={onToggleMusic}
        onReplay={onReplay}
        onShare={handleShare}
        copied={copiedShare}
      />

      <main className="flex-1 w-full pb-12">
        {/* 1. Botanical Oval Cover */}
        <section id="ribbon-home" className="w-full bg-[#F5F2E6] py-5 sm:py-8 px-3 sm:px-6">
          <div className="max-w-xl mx-auto">
            <div className="w-full aspect-[3/4.2] shadow-[0_14px_34px_rgba(38,48,30,0.1)] rounded-[2px] overflow-hidden">
              <SageBotanicalCover
                template={template}
                design={design}
                celebrants={event.celebrants}
                subtitle={event.subtitle}
                date={event.date}
                city={event.city}
                guestName={guestName}
                showScrollCue
                onScrollCueClick={() => scrollToSection('ribbon-countdown')}
              />
            </div>

            {event.story && (
              <div className="mt-8 px-4 text-center max-w-md mx-auto">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#5B6B4A] font-medium">
                  {event.hosts}
                </p>
                <p className="mt-2.5 font-serif italic text-sm sm:text-base text-[#465638] leading-relaxed">
                  {event.story}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 2. Pale Sage Striped Countdown with Scalloped Ornamental Frame */}
        <WeddingCountdown
          variant="sage-gatefold"
          eventDate={event.date}
          eventTime={event.time}
          timezone={event.timezone}
          label={event.countdownLabel || 'Forever begins in'}
        />

        {/* 3. Venue & Map (01 Location) */}
        {(isSectionVisible('venue') || isSectionVisible('ceremony')) && venues.length > 0 && (
          <section
            id="ribbon-location"
            aria-label="Wedding Venue and Map"
            className="w-full py-12 sm:py-16 px-5 sm:px-8 bg-[#F7F4EA] border-t border-[rgba(76,92,62,0.14)]"
          >
            <div className="max-w-xl mx-auto text-center">
              <p className="text-[11px] tracking-[0.26em] text-[#5B6B4A] font-medium">01</p>
              <h2
                className="mt-1 text-3xl sm:text-4xl text-[#2D3924]"
                style={{ fontFamily: 'var(--font-great-vibes), var(--font-playfair), Georgia, serif' }}
              >
                Location
              </h2>
              <div className="w-20 h-px bg-[rgba(76,92,62,0.28)] mx-auto mt-2 mb-8" />

              <div className="space-y-9">
                {venues.map((v) => {
                  const mapsUrl = getGoogleMapsDirectionsUrl(v);
                  const embedUrl =
                    typeof v.latitude === 'number' && typeof v.longitude === 'number'
                      ? getSafeOpenStreetMapEmbedUrl(v.latitude, v.longitude)
                      : null;

                  return (
                    <div key={v.id} className="space-y-2">
                      <p
                        className="text-base italic text-[#5B6B4A]"
                        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                      >
                        {v.label}
                      </p>
                      <h3 className="font-serif text-2xl text-[#2D3924]">{v.venueName}</h3>
                      <p className="text-xs sm:text-sm text-[#556447]">
                        {v.address || v.city}
                      </p>

                      {embedUrl ? (
                        <div className="mt-3 overflow-hidden border border-[rgba(76,92,62,0.22)] rounded-[2px] h-44 bg-[#ECEFE3]">
                          <iframe
                            title={`Map of ${v.venueName}`}
                            src={embedUrl}
                            className="w-full h-full border-0"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="mt-3 p-3.5 border border-[rgba(76,92,62,0.2)] bg-[#EFECE0] rounded-[2px] inline-flex items-center gap-2 text-xs text-[#455537]">
                          <MapPin size={14} />
                          <span>
                            {[
                              v.venueName,
                              v.address,
                              v.city && !v.address?.includes(v.city) ? v.city : undefined,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </span>
                        </div>
                      )}

                      <div className="pt-1">
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#2D3924] font-semibold border-b border-[#4C5C3E]/45 pb-0.5 hover:opacity-75 transition-opacity"
                        >
                          <span>Open in Maps</span>
                          <ExternalLink size={11} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {(event.directionsNote || event.ceremonyDetails?.directions) && (
                <div className="mt-10 pt-8 border-t border-[rgba(76,92,62,0.14)] max-w-md mx-auto">
                  <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#5B6B4A] font-semibold">
                    Directions &amp; Parking
                  </p>
                  <p className="mt-1.5 font-serif text-xs sm:text-sm text-[#435236] leading-relaxed">
                    {event.directionsNote || event.ceremonyDetails?.directions}
                  </p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 4. Wedding-Day Timeline (02 The Day with Sage Bow & Illustrated Milestones) */}
        {isSectionVisible('schedule') && (
          <section
            id="ribbon-schedule"
            aria-label="Wedding Day Timeline"
            className="w-full py-12 sm:py-16 px-5 sm:px-8 bg-[#F7F4EA] border-t border-[rgba(76,92,62,0.14)]"
          >
            <div className="max-w-md mx-auto text-center">
              <SageBowAccent />
              <p className="mt-2 text-[11px] tracking-[0.26em] text-[#5B6B4A] font-medium">02</p>
              <h2
                className="mt-1 text-3xl sm:text-4xl text-[#2D3924]"
                style={{ fontFamily: 'var(--font-great-vibes), var(--font-playfair), Georgia, serif' }}
              >
                The Day
              </h2>
              <div className="w-20 h-px bg-[rgba(76,92,62,0.28)] mx-auto mt-2 mb-10" />

              <div className="space-y-8">
                {schedule.map((item, idx) => (
                  <div key={`${item.time}-${idx}`} className="space-y-2">
                    <TimelineMilestoneIcon index={idx % 3} />
                    <p className="text-sm sm:text-base font-serif tracking-[0.16em] text-[#354429]">
                      {item.time}
                    </p>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#2D3924]">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-xs sm:text-sm text-[#5A6A4C] max-w-xs mx-auto leading-relaxed">
                        {item.description}
                      </p>
                    )}
                    {idx < schedule.length - 1 && (
                      <div className="pt-2 text-[#7A8A68] text-sm select-none" aria-hidden="true">
                        ↴
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 5. Dress Code Frame & Colour Swatches on Pale Sage Stripes */}
        <section
          id="ribbon-dress-code"
          aria-label="Dress Code and Colour Palette"
          className="w-full py-12 sm:py-16 px-4 sm:px-6"
          style={{
            backgroundColor: '#F6F3E8',
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(164, 179, 146, 0.34) 0px, rgba(164, 179, 146, 0.34) 24px, rgba(246, 243, 232, 0.9) 24px, rgba(246, 243, 232, 0.9) 48px)',
          }}
        >
          <div
            className="max-w-md mx-auto bg-[#FAF8F0] px-6 py-10 sm:px-8 sm:py-12 text-center shadow-[0_12px_28px_rgba(45,56,35,0.08)]"
            style={{
              border: '2px solid #72845C',
              borderRadius: '26px',
              boxShadow:
                '0 12px 28px rgba(45, 56, 35, 0.08), inset 0 0 0 4px #FAF8F0, inset 0 0 0 5px rgba(114, 132, 92, 0.5)',
            }}
          >
            <p className="text-[11px] tracking-[0.26em] text-[#5B6B4A] font-medium">03</p>
            <h2
              className="mt-1 text-3xl sm:text-4xl text-[#2D3924]"
              style={{ fontFamily: 'var(--font-great-vibes), var(--font-playfair), Georgia, serif' }}
            >
              Dress code
            </h2>
            <div className="w-20 h-px bg-[rgba(76,92,62,0.28)] mx-auto mt-2 mb-6" />

            <h3
              className="text-2xl sm:text-3xl text-[#2D3924]"
              style={{ fontFamily: 'var(--font-great-vibes), var(--font-playfair), Georgia, serif' }}
            >
              Formal elegance
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-[#4F5F42] leading-relaxed max-w-xs mx-auto">
              {event.dressCode ||
                event.ceremonyDetails?.dressCode ||
                'We kindly ask for evening attire. Please avoid white.'}
            </p>

            {/* Colour Swatches */}
            <div
              className="mt-7 flex items-center justify-center gap-3.5"
              aria-label="Suggested attire colour palette"
            >
              {dressColors.map((hex, i) => (
                <span
                  key={`${hex}-${i}`}
                  className="w-9 h-9 rounded-full border border-[#3E4C32]/65 shadow-xs"
                  style={{ backgroundColor: hex }}
                  title={hex}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 6. Gifts (04 Gift list) */}
        {isSectionVisible('registry') && (
          <section
            id="ribbon-gifts"
            aria-label="Wedding Gift List"
            className="w-full py-12 sm:py-16 px-5 sm:px-8 bg-[#F7F4EA] border-t border-[rgba(76,92,62,0.14)]"
          >
            <div className="max-w-md mx-auto text-center">
              <p className="text-[11px] tracking-[0.26em] text-[#5B6B4A] font-medium">04</p>
              <h2
                className="mt-1 text-3xl sm:text-4xl text-[#2D3924]"
                style={{ fontFamily: 'var(--font-great-vibes), var(--font-playfair), Georgia, serif' }}
              >
                Gift list
              </h2>
              <div className="w-20 h-px bg-[rgba(76,92,62,0.28)] mx-auto mt-2 mb-6" />

              <h3 className="font-serif text-2xl text-[#2D3924]">A gift for us</h3>
              <p className="mt-3 text-xs sm:text-sm text-[#4F5F42] leading-relaxed">
                Your presence is the greatest gift. For those who wish to give us something, we have chosen to collect contributions toward our honeymoon and new home.
              </p>

              {event.mpesaNumber && (
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setShowGiftDetails((prev) => !prev)}
                    className="inline-flex items-center justify-center px-6 py-2.5 min-h-[42px] border border-[rgba(76,92,62,0.38)] text-[10px] uppercase tracking-[0.22em] font-semibold text-[#2D3924] hover:bg-[#1E3323] hover:text-[#F5F2E6] transition-colors cursor-pointer"
                  >
                    {showGiftDetails ? 'Hide Gift Details' : 'Show Gift Details'}
                  </button>

                  {showGiftDetails && (
                    <div className="mt-5 p-5 border border-[rgba(76,92,62,0.24)] bg-[#FAF8F0] text-left space-y-3">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#5B6B4A]">
                        {event.mpesaRecipient || event.celebrants}
                      </p>
                      <p className="font-mono text-sm text-[#2D3924] tracking-wider">
                        {event.mpesaType?.toUpperCase() || 'TILL'}: {event.mpesaNumber}
                      </p>
                      <button
                        type="button"
                        onClick={copyGiftAccount}
                        className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] bg-[#1E3323] text-[#F5F2E6] text-[10px] uppercase tracking-[0.2em] font-semibold cursor-pointer"
                      >
                        {copiedGift ? <Check size={13} /> : <Copy size={13} />}
                        <span>{copiedGift ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-6 text-left">
                <RegistrySection
                  mpesaType={event.mpesaType}
                  mpesaNumber={event.mpesaNumber}
                  recipientName={event.mpesaRecipient}
                  accountReference={event.mpesaReference}
                  previewMode={previewMode}
                />
              </div>
            </div>
          </section>
        )}

        {/* 7. RSVP (05 RSVP with Dove Illustration) */}
        {isSectionVisible('rsvp') && (
          <section
            aria-label="Wedding RSVP"
            className="w-full py-12 sm:py-16 px-4 sm:px-8 bg-[#F7F4EA] border-t border-[rgba(76,92,62,0.14)]"
          >
            <div className="max-w-xl mx-auto text-center mb-4">
              <DoveEnvelopeIllustration />
              <p className="mt-2 text-[11px] tracking-[0.26em] text-[#5B6B4A] font-medium">05</p>
              <h2
                className="mt-1 text-3xl sm:text-4xl text-[#2D3924]"
                style={{ fontFamily: 'var(--font-great-vibes), var(--font-playfair), Georgia, serif' }}
              >
                RSVP
              </h2>
              <div className="w-20 h-px bg-[rgba(76,92,62,0.28)] mx-auto mt-2" />
            </div>

            <div className="max-w-xl mx-auto">
              <RSVPSection
                eventId={event.id}
                deadline={event.rsvpDeadline}
                guestToken={guestToken}
                defaultGuestName={guestName}
                allowedPlusOnes={allowedPlusOnes}
                previewMode={previewMode}
                customQuestions={event.customQuestions}
              />
            </div>
          </section>
        )}

        {/* 8. FAQ (06 Frequently Asked Questions) */}
        {isSectionVisible('faq') && faqs.length > 0 && (
          <section
            id="ribbon-faq"
            aria-label="Frequently Asked Questions"
            className="w-full py-12 sm:py-16 px-5 sm:px-8 bg-[#F7F4EA] border-t border-[rgba(76,92,62,0.14)]"
          >
            <div className="max-w-md mx-auto">
              <div className="text-center mb-8">
                <p className="text-[11px] tracking-[0.26em] text-[#5B6B4A] font-medium">06</p>
                <h2
                  className="mt-1 text-2xl sm:text-3xl text-[#2D3924]"
                  style={{ fontFamily: 'var(--font-great-vibes), var(--font-playfair), Georgia, serif' }}
                >
                  Frequently Asked Questions
                </h2>
                <div className="w-20 h-px bg-[rgba(76,92,62,0.28)] mx-auto mt-2" />
              </div>

              <div className="divide-y divide-[rgba(76,92,62,0.16)] border-y border-[rgba(76,92,62,0.16)]">
                {faqs.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={`${item.question}-${idx}`}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full py-4 min-h-[48px] flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="font-serif text-base text-[#2D3924]">
                          {item.question}
                        </span>
                        <ChevronDown
                          size={16}
                          className={`shrink-0 text-[#5B6B4A] transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 text-xs sm:text-sm text-[#4F5F42] leading-relaxed">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 9. Closing Composition on Pale Sage Stripes */}
        <WeddingClosing
          variant="sage-gatefold"
          monogram={monogram}
          celebrants={event.celebrants}
          eventDate={event.date}
          eventTitle={event.title}
          location={[event.venue, event.city].filter(Boolean).join(', ')}
          onReplay={onReplay}
        />
      </main>

      <WeddingBottomBar
        variant="sage-gatefold"
        hasAudio={hasAudio}
        musicPlaying={musicPlaying}
        onToggleMusic={onToggleMusic}
      />
    </div>
  );
}
