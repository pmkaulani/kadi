'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { parseEventDateTime, calculateCountdown } from '@/lib/countdown/timer';

export interface WeddingCountdownProps {
  variant: 'blue-floral' | 'sage-gatefold';
  eventDate: string;
  eventTime?: string;
  timezone?: string;
  label?: string;
}

const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

function WeddingCakeIllustration() {
  return (
    <svg
      viewBox="0 0 260 220"
      className="w-44 sm:w-52 h-auto mx-auto mt-6 select-none"
      fill="none"
      aria-hidden="true"
    >
      {/* Pedestal cake stand */}
      <ellipse cx="130" cy="196" rx="64" ry="8" fill="#E9EEF6" stroke="#2B4670" strokeWidth="1.2" />
      <path d="M118 176 L112 195 L148 195 L142 176 Z" fill="#F8FAFD" stroke="#2B4670" strokeWidth="1.2" />
      <ellipse cx="130" cy="176" rx="72" ry="9" fill="#FAF6EE" stroke="#2B4670" strokeWidth="1.2" />

      {/* Bottom tier */}
      <path d="M74 132 L74 172 C74 177, 186 177, 186 172 L186 132 Z" fill="#FCFBF8" stroke="#2B4670" strokeWidth="1.25" />
      <ellipse cx="130" cy="132" rx="56" ry="7" fill="#FFFFFF" stroke="#2B4670" strokeWidth="1.15" />
      {/* Scalloped piped icing on bottom tier */}
      <path
        d="M74 136 Q84 146 94 136 Q104 146 114 136 Q124 146 134 136 Q144 146 154 136 Q164 146 174 136 Q180 142 186 136"
        stroke="#7392BC"
        strokeWidth="1.1"
        fill="none"
      />

      {/* Middle tier */}
      <path d="M90 92 L90 130 C90 134, 170 134, 170 130 L170 92 Z" fill="#FCFBF8" stroke="#2B4670" strokeWidth="1.25" />
      <ellipse cx="130" cy="92" rx="40" ry="6" fill="#FFFFFF" stroke="#2B4670" strokeWidth="1.15" />
      <path
        d="M90 96 Q100 104 110 96 Q120 104 130 96 Q140 104 150 96 Q160 104 170 96"
        stroke="#7392BC"
        strokeWidth="1.05"
        fill="none"
      />

      {/* Top tier */}
      <path d="M106 56 L106 90 C106 94, 154 94, 154 90 L154 56 Z" fill="#FCFBF8" stroke="#2B4670" strokeWidth="1.25" />
      <ellipse cx="130" cy="56" rx="24" ry="4.5" fill="#FFFFFF" stroke="#2B4670" strokeWidth="1.15" />

      {/* Blue floral watercolor-style garlands & peonies on cake */}
      <g>
        <circle cx="96" cy="128" r="9" fill="#89A7CF" stroke="#2B4670" strokeWidth="1" />
        <circle cx="96" cy="128" r="4" fill="#325587" />
        <circle cx="109" cy="133" r="6" fill="#B9CDE6" stroke="#2B4670" strokeWidth="0.9" />
        <path d="M84 126 C77 122, 76 116, 83 114 C88 117, 89 122, 84 126 Z" fill="#6F8DB5" stroke="#2B4670" strokeWidth="0.8" />

        <circle cx="163" cy="164" r="9" fill="#7D9CC7" stroke="#2B4670" strokeWidth="1" />
        <circle cx="163" cy="164" r="3.8" fill="#2A4772" />
        <circle cx="149" cy="169" r="6" fill="#C4D6EB" stroke="#2B4670" strokeWidth="0.9" />
        <path d="M174 163 C181 159, 183 153, 176 151 C171 154, 170 159, 174 163 Z" fill="#6F8DB5" stroke="#2B4670" strokeWidth="0.8" />

        {/* Floral cake topper */}
        <circle cx="130" cy="46" r="8" fill="#5D81B3" stroke="#2B4670" strokeWidth="1" />
        <circle cx="120" cy="50" r="6" fill="#A6BEE0" stroke="#2B4670" strokeWidth="0.9" />
        <circle cx="140" cy="50" r="6" fill="#A6BEE0" stroke="#2B4670" strokeWidth="0.9" />
        <path d="M126 36 C122 29, 128 24, 130 31 C132 24, 138 29, 134 36 Z" fill="#83A0C7" stroke="#2B4670" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

function SageBowWreath({
  date,
  weekday,
}: {
  date: string;
  weekday: string;
}) {
  return (
    <div className="relative max-w-sm mx-auto mt-10 pt-4 pb-6 px-4 text-center">
      {/* Illustrated sage ribbon-tied botanical crest */}
      <svg
        viewBox="0 0 320 120"
        className="w-72 sm:w-80 h-auto mx-auto -mb-4 select-none"
        fill="none"
        aria-hidden="true"
      >
        {/* Left olive branch */}
        <path
          d="M152 38 C116 36, 76 48, 36 80"
          stroke="#5C6E48"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {[
          [130, 38, -28],
          [106, 44, -36],
          [82, 54, -42],
          [60, 66, -46],
          [116, 47, 18],
          [92, 56, 14],
          [68, 69, 10],
        ].map(([cx, cy, rot], idx) => (
          <ellipse
            key={`l-${idx}`}
            cx={cx}
            cy={cy}
            rx="10"
            ry="4"
            transform={`rotate(${rot} ${cx} ${cy})`}
            fill="#9CAF84"
            fillOpacity="0.65"
            stroke="#5C6E48"
            strokeWidth="0.9"
          />
        ))}

        {/* Right olive branch */}
        <path
          d="M168 38 C204 36, 244 48, 284 80"
          stroke="#5C6E48"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {[
          [190, 38, 28],
          [214, 44, 36],
          [238, 54, 42],
          [260, 66, 46],
          [204, 47, -18],
          [228, 56, -14],
          [252, 69, -10],
        ].map(([cx, cy, rot], idx) => (
          <ellipse
            key={`r-${idx}`}
            cx={cx}
            cy={cy}
            rx="10"
            ry="4"
            transform={`rotate(${rot} ${cx} ${cy})`}
            fill="#9CAF84"
            fillOpacity="0.65"
            stroke="#5C6E48"
            strokeWidth="0.9"
          />
        ))}

        {/* Delicate sage ribbon bow at top center */}
        <path
          d="M155 34 C140 20, 122 20, 124 34 C126 44, 144 40, 155 36 Z"
          fill="#8E9E75"
          stroke="#4F5E3D"
          strokeWidth="1"
        />
        <path
          d="M165 34 C180 20, 198 20, 196 34 C194 44, 176 40, 165 36 Z"
          fill="#8E9E75"
          stroke="#4F5E3D"
          strokeWidth="1"
        />
        <path d="M156 38 L145 64 L154 60 Z" fill="#7D8D65" stroke="#4F5E3D" strokeWidth="0.9" />
        <path d="M164 38 L175 64 L166 60 Z" fill="#7D8D65" stroke="#4F5E3D" strokeWidth="0.9" />
        <circle cx="160" cy="35" r="4.5" fill="#A3B28B" stroke="#4F5E3D" strokeWidth="1" />
      </svg>

      <p className="text-[10px] uppercase tracking-[0.26em] text-[#5B6B4A] font-medium">
        Date
      </p>
      <p className="mt-1 font-serif text-2xl sm:text-3xl text-[#2D3924]">
        {date}
      </p>
      {weekday && (
        <p className="mt-1 font-serif italic text-xs sm:text-sm text-[#667658]">
          {weekday}
        </p>
      )}
    </div>
  );
}

export function WeddingCountdown({
  variant,
  eventDate,
  eventTime,
  timezone = 'Africa/Nairobi',
  label = 'Forever begins in',
}: WeddingCountdownProps) {
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date>(() => new Date(0));

  const parsed = useMemo(
    () => parseEventDateTime(eventDate, eventTime, timezone),
    [eventDate, eventTime, timezone]
  );

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
  }, []);

  useEffect(() => {
    if (!mounted || !parsed.isValid) return;
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, [mounted, parsed.isValid]);

  const countdown = useMemo(() => {
    if (!parsed.isValid) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, status: 'upcoming' as const };
    }
    return calculateCountdown(parsed.targetDate, now, { label });
  }, [parsed, now, label]);

  const weekday = parsed.isValid ? WEEKDAY_NAMES[parsed.targetDate.getDay()] : '';
  const units = [
    { value: String(countdown.days).padStart(2, '0'), label: 'DAYS' },
    { value: String(countdown.hours).padStart(2, '0'), label: 'HOURS' },
    { value: String(countdown.minutes).padStart(2, '0'), label: 'MINUTES' },
    { value: String(countdown.seconds).padStart(2, '0'), label: 'SECONDS' },
  ];

  if (variant === 'sage-gatefold') {
    return (
      <section
        id="ribbon-countdown"
        aria-label="Wedding Countdown"
        className="w-full py-12 sm:py-16 px-4 sm:px-6"
        style={{
          backgroundColor: '#F6F3E8',
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(164, 179, 146, 0.34) 0px, rgba(164, 179, 146, 0.34) 24px, rgba(246, 243, 232, 0.9) 24px, rgba(246, 243, 232, 0.9) 48px)',
        }}
      >
        {/* Scalloped ornamental countdown frame */}
        <div className="max-w-md mx-auto relative">
          <div
            className="bg-[#FAF8F0] px-6 py-9 sm:px-8 sm:py-11 text-center shadow-[0_12px_28px_rgba(45,56,35,0.08)] relative"
            style={{
              border: '2px solid #72845C',
              borderRadius: '26px',
              boxShadow:
                '0 12px 28px rgba(45, 56, 35, 0.08), inset 0 0 0 4px #FAF8F0, inset 0 0 0 5px rgba(114, 132, 92, 0.55)',
            }}
          >
            {/* Scalloped corner notches */}
            <span className="hidden sm:block absolute -top-2.5 left-1/2 -translate-x-1/2 w-10 h-4 bg-[#FAF8F0] border-t-2 border-x-2 border-[#72845C] rounded-t-full" aria-hidden="true" />
            <span className="hidden sm:block absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-10 h-4 bg-[#FAF8F0] border-b-2 border-x-2 border-[#72845C] rounded-b-full" aria-hidden="true" />

            <p className="text-[10px] uppercase tracking-[0.26em] text-[#5B6B4A] font-medium">
              The Countdown
            </p>
            <h2
              className="mt-1.5 text-2xl sm:text-3xl text-[#2D3924]"
              style={{ fontFamily: 'var(--font-great-vibes), var(--font-playfair), Georgia, serif' }}
            >
              {label}
            </h2>

            <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-4" suppressHydrationWarning>
              {units.map((u) => (
                <div key={u.label} className="text-center">
                  <div className="font-serif text-2xl sm:text-3xl text-[#2D3924] tabular-nums">
                    {mounted ? u.value : '--'}
                  </div>
                  <div className="mt-1 text-[8.5px] sm:text-[9px] tracking-[0.22em] text-[#697859] uppercase">
                    {u.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#FAF8F0]/95 mt-8 rounded-sm border border-[#72845C]/25">
            <SageBowWreath date={eventDate} weekday={weekday} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="ribbon-countdown"
      aria-label="Wedding Countdown"
      className="w-full py-12 sm:py-16 px-4 sm:px-6 bg-[#FAF6EE] relative overflow-hidden"
    >
      <div className="max-w-lg mx-auto text-center">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#455F88] font-medium">
          The Countdown
        </p>
        <h2 className="mt-2 font-serif italic text-2xl sm:text-3xl text-[#1A2F52]">
          {label}
        </h2>

        <div className="mt-7 grid grid-cols-4 gap-2 sm:gap-6 max-w-md mx-auto" suppressHydrationWarning>
          {units.map((u) => (
            <div key={u.label} className="text-center">
              <div className="font-serif text-3xl sm:text-4xl text-[#1A2F52] tabular-nums">
                {mounted ? u.value : '--'}
              </div>
              <div className="mt-1.5 text-[9px] tracking-[0.22em] text-[#5C7295] uppercase">
                {u.label}
              </div>
            </div>
          ))}
        </div>

        {/* Illustrated wedding cake centerpiece */}
        <WeddingCakeIllustration />

        {/* Date block flanked by watercolor floral corner accents */}
        <div className="relative mt-8 pt-6 pb-4 max-w-sm mx-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/invitations/blue-floral/floral-corner.webp"
            alt=""
            aria-hidden="true"
            className="w-20 h-20 object-cover rounded-sm opacity-80 absolute left-0 top-0 pointer-events-none select-none mix-blend-multiply"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/invitations/blue-floral/floral-corner.webp"
            alt=""
            aria-hidden="true"
            className="w-20 h-20 object-cover rounded-sm opacity-80 absolute right-0 top-0 pointer-events-none select-none mix-blend-multiply -scale-x-100"
          />
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#4A638C] font-medium">
            Date
          </p>
          <p className="mt-1 font-serif text-2xl sm:text-3xl text-[#1A2F52]">
            {eventDate}
          </p>
          {weekday && (
            <p className="mt-1 font-serif italic text-xs sm:text-sm text-[#5B7296]">
              {weekday}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
