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
import { BlueFloralCover } from '@/components/animation/ribbon/BlueFloralCover';
import { WeddingTopBar, WeddingBottomBar } from './WeddingNavigation';
import { WeddingCountdown } from './WeddingCountdown';
import { WeddingClosing } from './WeddingClosing';

export interface RibbonWebsiteProps {
  template: TemplateDefinition;
  event: EventEntity;
  design?: Partial<EventDesignEntity>;
  monogram: string;
  guestToken?: string;
  guestName?: string;
  allowedPlusOnes?: number;
  previewMode?: boolean;
  visibleSections?: string[];
  hasAudio?: boolean;
  musicPlaying?: boolean;
  onToggleMusic?: () => void;
  onReplay?: () => void;
}

function AttireLineIllustration() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="w-20 h-20 mx-auto text-[#35517A] select-none"
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate formal evening gown & tuxedo silhouette sketch */}
      <path
        d="M44 26 L48 44 L36 96 C44 100, 56 100, 62 96 L53 44 L56 26 C52 28, 48 28, 44 26 Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="#EBF1F9"
        fillOpacity="0.65"
      />
      <path d="M45 44 L54 44" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M68 28 L86 28 L90 56 L82 56 L82 96 L74 96 L74 68 L70 96 L64 96 L64 56 L60 56 Z"
        stroke="currentColor"
        strokeWidth="1.15"
        fill="#DCE6F4"
        fillOpacity="0.55"
      />
      <path d="M74 28 L77 38 L80 28" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function BlueFloralWebsite({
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
  const isSectionVisible = (key: string) =>
    !visibleSet || visibleSet.has(key);

  const venues = useMemo(() => extractVenuesFromEvent(event), [event]);
  const schedule = event.programmeSchedule?.length
    ? event.programmeSchedule
    : [
        {
          time: '15:30',
          title: 'Guest arrival',
          description: 'Welcome aperitivo in the garden.',
        },
        {
          time: '16:00',
          title: 'Ceremony',
          description: 'Exchange of vows in the courtyard.',
        },
        {
          time: '18:30',
          title: 'Dinner & celebrations',
          description: 'Evening feast with live music.',
        },
      ];

  const faqs = event.faqItems?.length
    ? event.faqItems
    : [
        {
          question: 'Can I bring a plus one?',
          answer:
            'Please check the number of guests indicated on your personal RSVP form.',
        },
        {
          question: 'Where can I stay nearby?',
          answer:
            'We have reserved guest room blocks near the venue. Contact us for recommendations.',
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
      className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1A2F52]"
      data-website-theme="blue-floral-ribbon"
    >
      {/* Top Dark Navy Header + Sticky Bottom Bar managed via WeddingNavigation */}
      <WeddingTopBar
        variant="blue-floral"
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
        {/* 1. Introduction & Portrait Cover */}
        <section id="ribbon-home" className="w-full bg-[#FAF6EE]">
          <div className="max-w-xl mx-auto pt-4 pb-8 px-3 sm:px-6">
            <div className="w-full aspect-[3/4.2] shadow-[0_14px_34px_rgba(26,47,82,0.1)] rounded-[2px] overflow-hidden">
              <BlueFloralCover
                template={template}
                design={design}
                celebrants={event.celebrants}
                hosts={event.hosts}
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
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#455F88] font-medium">
                  {event.hosts}
                </p>
                <p className="mt-3 font-serif italic text-sm sm:text-base text-[#2E466E] leading-relaxed">
                  {event.story}
                </p>
              </div>
            )}
          </div>

          {/* Wide Watercolor Floral Banner Transition */}
          <div className="w-full max-w-2xl mx-auto overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/invitations/blue-floral/floral-banner.webp"
              alt="Blue and white watercolor floral decoration"
              className="w-full h-36 sm:h-48 object-cover object-top mix-blend-multiply select-none pointer-events-none"
              draggable={false}
            />
          </div>
        </section>

        {/* 2. Countdown with Illustrated Wedding Cake */}
        <WeddingCountdown
          variant="blue-floral"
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
            className="w-full py-12 sm:py-16 px-5 sm:px-8 bg-[#FAF6EE] border-t border-[rgba(27,49,86,0.1)]"
          >
            <div className="max-w-xl mx-auto text-center">
              <p className="text-[11px] tracking-[0.26em] text-[#4A6288] font-medium">01</p>
              <h2 className="mt-1 font-serif italic text-3xl sm:text-4xl text-[#1A2F52]">
                Location
              </h2>
              <div className="w-16 h-px bg-[rgba(27,49,86,0.28)] mx-auto mt-3 mb-8" />

              <div className="space-y-10">
                {venues.map((v) => {
                  const mapsUrl = getGoogleMapsDirectionsUrl(v);
                  const embedUrl =
                    typeof v.latitude === 'number' && typeof v.longitude === 'number'
                      ? getSafeOpenStreetMapEmbedUrl(v.latitude, v.longitude)
                      : null;

                  return (
                    <div key={v.id} className="space-y-2.5">
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[#4A6288] font-semibold">
                        {v.label}
                      </p>
                      <h3 className="font-serif text-2xl text-[#1A2F52]">{v.venueName}</h3>
                      <p className="text-xs sm:text-sm text-[#405980]">
                        {v.address || v.city}
                      </p>

                      {embedUrl ? (
                        <div className="mt-4 overflow-hidden border border-[rgba(27,49,86,0.2)] rounded-[2px] h-44 bg-[#EEF2F8]">
                          <iframe
                            title={`Map of ${v.venueName}`}
                            src={embedUrl}
                            className="w-full h-full border-0"
                            loading="lazy"
                          />
                        </div>
                      ) : (
                        <div className="mt-4 p-4 border border-[rgba(27,49,86,0.18)] bg-[#F3EFE6] rounded-[2px] flex items-center justify-center gap-2 text-xs text-[#375179]">
                          <MapPin size={15} />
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
                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#1A2F52] font-semibold border-b border-[#1A2F52]/40 pb-0.5 hover:opacity-75 transition-opacity"
                        >
                          <span>Open in Maps</span>
                          <ExternalLink size={11} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Travel & Parking Directions */}
              {(event.directionsNote || event.ceremonyDetails?.directions) && (
                <div className="mt-10 pt-8 border-t border-[rgba(27,49,86,0.12)] space-y-5 text-center max-w-md mx-auto">
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.24em] text-[#4A6288] font-semibold">
                      Travel &amp; Parking
                    </p>
                    <p className="mt-1.5 font-serif text-xs sm:text-sm text-[#2F466D] leading-relaxed">
                      {event.directionsNote || event.ceremonyDetails?.directions}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 4. Wedding Schedule (02 The Day) */}
        {isSectionVisible('schedule') && (
          <section
            id="ribbon-schedule"
            aria-label="Wedding Day Schedule"
            className="w-full py-12 sm:py-16 px-5 sm:px-8 bg-[#FAF6EE] border-t border-[rgba(27,49,86,0.1)] relative overflow-hidden"
          >
            <div className="max-w-xl mx-auto">
              <div className="text-center mb-10">
                <p className="text-[11px] tracking-[0.26em] text-[#4A6288] font-medium">02</p>
                <h2 className="mt-1 font-serif italic text-3xl sm:text-4xl text-[#1A2F52]">
                  The Day
                </h2>
                <div className="w-16 h-px bg-[rgba(27,49,86,0.28)] mx-auto mt-3" />
              </div>

              <div className="space-y-6 max-w-md mx-auto">
                {schedule.map((item, idx) => (
                  <div
                    key={`${item.time}-${idx}`}
                    className="grid grid-cols-[72px_1fr] gap-4 items-baseline pb-5 border-b border-[rgba(27,49,86,0.1)] last:border-b-0"
                  >
                    <span className="text-xs sm:text-sm font-serif text-[#4C658C] tabular-nums">
                      {item.time}
                    </span>
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl text-[#1A2F52]">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="mt-1 text-xs sm:text-sm text-[#4C658C] leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom-left Blue Floral Watercolor Spray */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/invitations/blue-floral/floral-corner.webp"
              alt=""
              aria-hidden="true"
              className="w-40 sm:w-52 h-auto mt-6 -ml-4 opacity-85 mix-blend-multiply select-none pointer-events-none"
            />
          </section>
        )}

        {/* 5. Formal Dress Code (03 Dress code) */}
        <section
          id="ribbon-dress-code"
          aria-label="Formal Dress Code"
          className="w-full py-12 sm:py-16 px-5 sm:px-8 bg-[#FAF6EE] border-t border-[rgba(27,49,86,0.1)]"
        >
          <div className="max-w-md mx-auto text-center">
            <AttireLineIllustration />
            <p className="mt-3 text-[11px] tracking-[0.26em] text-[#4A6288] font-medium">03</p>
            <h2 className="mt-1 font-serif italic text-2xl sm:text-3xl text-[#1A2F52]">
              Dress code
            </h2>
            <div className="w-16 h-px bg-[rgba(27,49,86,0.28)] mx-auto mt-3 mb-5" />
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1A2F52]">
              Formal elegance
            </h3>
            <p className="mt-3 text-xs sm:text-sm text-[#445D84] leading-relaxed max-w-xs mx-auto">
              {event.dressCode ||
                event.ceremonyDetails?.dressCode ||
                'We kindly ask for evening attire. Please avoid white.'}
            </p>
          </div>
        </section>

        {/* 6. Gifts (04 Gift list) */}
        {isSectionVisible('registry') && (
          <section
            id="ribbon-gifts"
            aria-label="Wedding Gift List"
            className="w-full py-12 sm:py-16 px-5 sm:px-8 bg-[#FAF6EE] border-t border-[rgba(27,49,86,0.1)]"
          >
            <div className="max-w-md mx-auto text-center">
              <p className="text-[11px] tracking-[0.26em] text-[#4A6288] font-medium">04</p>
              <h2 className="mt-1 font-serif italic text-3xl sm:text-4xl text-[#1A2F52]">
                Gift list
              </h2>
              <div className="w-16 h-px bg-[rgba(27,49,86,0.28)] mx-auto mt-3 mb-6" />

              <h3 className="font-serif text-2xl text-[#1A2F52]">A gift for us</h3>
              <p className="mt-3 text-xs sm:text-sm text-[#445D84] leading-relaxed">
                Your presence is the greatest gift. For those who wish to give us something, we have chosen to collect contributions toward our next chapter together.
              </p>

              {event.mpesaNumber && (
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setShowGiftDetails((prev) => !prev)}
                    className="inline-flex items-center justify-center px-6 py-2.5 min-h-[42px] border border-[rgba(27,49,86,0.34)] text-[10px] uppercase tracking-[0.22em] font-semibold text-[#1A2F52] hover:bg-[#1B3156] hover:text-[#FAF6EE] transition-colors cursor-pointer"
                  >
                    {showGiftDetails ? 'Hide Gift Details' : 'Show Gift Details'}
                  </button>

                  {showGiftDetails && (
                    <div className="mt-5 p-5 border border-[rgba(27,49,86,0.24)] bg-[#FCF9F3] text-left space-y-3">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#556B91]">
                        {event.mpesaRecipient || event.celebrants}
                      </p>
                      <p className="font-mono text-sm text-[#1A2F52] tracking-wider">
                        {event.mpesaType?.toUpperCase() || 'TILL'}: {event.mpesaNumber}
                      </p>
                      <button
                        type="button"
                        onClick={copyGiftAccount}
                        className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] bg-[#1B3156] text-[#FAF6EE] text-[10px] uppercase tracking-[0.2em] font-semibold cursor-pointer"
                      >
                        {copiedGift ? <Check size={13} /> : <Copy size={13} />}
                        <span>{copiedGift ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Preserve full canonical Kadi M-Pesa / Registry capabilities */}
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

        {/* 7. RSVP (05 RSVP) */}
        {isSectionVisible('rsvp') && (
          <section
            aria-label="Wedding RSVP"
            className="w-full py-12 sm:py-16 px-4 sm:px-8 bg-[#FAF6EE] border-t border-[rgba(27,49,86,0.1)]"
          >
            <div className="max-w-xl mx-auto text-center mb-4">
              <p className="text-[11px] tracking-[0.26em] text-[#4A6288] font-medium">05</p>
              <h2 className="mt-1 font-serif italic text-3xl sm:text-4xl text-[#1A2F52]">
                RSVP
              </h2>
              <div className="w-16 h-px bg-[rgba(27,49,86,0.28)] mx-auto mt-3" />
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
            className="w-full py-12 sm:py-16 px-5 sm:px-8 bg-[#FAF6EE] border-t border-[rgba(27,49,86,0.1)]"
          >
            <div className="max-w-md mx-auto">
              <div className="text-center mb-8">
                <p className="text-[11px] tracking-[0.26em] text-[#4A6288] font-medium">06</p>
                <h2 className="mt-1 font-serif italic text-2xl sm:text-3xl text-[#1A2F52]">
                  Frequently Asked Questions
                </h2>
                <div className="w-16 h-px bg-[rgba(27,49,86,0.28)] mx-auto mt-3" />
              </div>

              <div className="divide-y divide-[rgba(27,49,86,0.14)] border-y border-[rgba(27,49,86,0.14)]">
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
                        <span className="font-serif text-base text-[#1A2F52]">
                          {item.question}
                        </span>
                        <ChevronDown
                          size={16}
                          className={`shrink-0 text-[#4A6288] transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 text-xs sm:text-sm text-[#435C84] leading-relaxed">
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

        {/* 9. Closing */}
        <WeddingClosing
          variant="blue-floral"
          monogram={monogram}
          celebrants={event.celebrants}
          eventDate={event.date}
          eventTitle={event.title}
          location={[event.venue, event.city].filter(Boolean).join(', ')}
          onReplay={onReplay}
        />
      </main>

      <WeddingBottomBar
        variant="blue-floral"
        hasAudio={hasAudio}
        musicPlaying={musicPlaying}
        onToggleMusic={onToggleMusic}
      />
    </div>
  );
}
