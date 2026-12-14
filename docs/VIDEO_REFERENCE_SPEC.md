# Kadi — Video Reference Design Specification

This document captures the actual visual and interaction patterns in the four videos supplied for Kadi on 12 October 2026. Treat these descriptions as the design source of truth. They are not requests to copy a creator's branding, watermarks, precise artwork or assets.

## The product idea

Kadi is not a normal website that happens to have a moving envelope. Each invitation is an art-directed, mobile-first mini-experience with a designed outer world, an envelope or cover reveal, a bespoke invitation composition, long-form event sections, optional audio, and useful actions such as maps and RSVP. The creator platform is the studio for composing these experiences; it must not reduce them to a generic form or card dashboard.

## Reference A — “These are for you” / gift-led birthday (about 36 seconds)

### Visual language
- Saturated ruby / crimson invitation world, cream paper and script typography.
- A closed envelope is presented as a designed object, surrounded by delicate line-art decorations.
- The invitation changes into a photo-led celebration cover using a full-bleed or wide hero photograph and celebratory script lettering.
- The content uses a “These are for you” gift motif. Message, flowers and cake are represented as separate illustrated objects, not as conventional feature cards.
- A scrapbook-like photograph composition follows: overlapping images, a record / turntable motif, and playful arrangements with different angles and scale.
- The visual world stays coherent through the sequence. It feels composed, not like components from a dashboard library.

### Required behaviour
1. Start at an illustrated envelope and a short “tap to open” cue.
2. The seal reacts; the flap opens; the card appears from inside the envelope.
3. Reveal the personalised cover and hero imagery.
4. Present three interactive gifts: personal message, flowers, and cake. Selecting each changes the content below it with a short, deliberate transition.
5. Reveal an irregular photo collage and record-player motif. If audio is configured, the record can rotate only while audio is playing.
6. Provide replay, share and RSVP access without covering the visual content.

## Reference B — pastel botanical birthday invitation (about 42 seconds)

### Visual language
- A soft cream paper surface with blush-pink flowers, botanical corners and sage / olive green sections.
- Large elegant script for the celebrant's name, restrained supporting text, a central medallion / arch and hand-drawn garden architecture.
- The invitation is vertically composed and scrollable. It moves from a light floral introduction into a darker green event-details section.
- The date, venue, address and RSVP are easy to locate. The RSVP area is a designed part of the invitation but the form remains usable.

### Required behaviour
1. Reveal floral artwork and the personalised name in a sequence.
2. Use a mask, unfolding paper or layered-card motion to transition between intro and detail section.
3. Put date and venue information into a clear visual hierarchy; do not bury it in a pile of generic cards.
4. Make the RSVP action obvious. The response form must use real application state and backend submission.
5. Keep decorative botanical movement subtle; provide a reduced-motion equivalent.

## Reference C — red disco / frame-based birthday invitation (about 17 seconds)

### Visual language
- Ruby-red background with a rich repeated texture, stars, silver disco balls and small whimsical illustrations.
- A central paper invitation sits within an ornamental frame. The frame and surrounding design form part of the invitation's identity.
- The central invitation uses strong scale contrast: very large script name, a large celebrant age, compact date details and venue artwork.
- Later sections include venue, house rules and a prominent RSVP area. A record/music control remains part of the visual world.

### Required behaviour
1. The outer frame remains visually coherent while the guest moves through the invitation.
2. Envelope opening reveals a custom birthday cover, rather than a default hero component.
3. Make age / milestone optional event data, not a hardcoded “19”.
4. Venue, house rules and RSVP can be sections in a configurable order.
5. Decorative disco balls and stars may move slowly, but never obscure touch targets, text or the form.
6. Music can only start after a deliberate user action and must have a working pause / mute control.

## Reference D — sage botanical wedding invitation (about 67 seconds)

### Visual language
- Ivory / warm white page, sage green botanical illustrations, blush floral accents, subtle paper grain and script names.
- A wax-sealed envelope opens. Several overlapping paper / image pieces appear to be drawn out of the envelope before the guest arrives at the main invitation.
- The long invitation combines a photo cover and opening phrase with distinct content passages: venue/map, RSVP, dress code, gallery, romantic quote/story, cash gift, hotel / accommodation link, and a closing photograph or message.
- Images vary in size and placement. Some are offset or layered. Content is not laid out as a set of equal-width rounded cards.
- Navigation / action links take guests directly to useful destinations such as map directions or booking links.

### Required behaviour
1. The opening sequence includes the seal, 3D flap, rising paper/card and an overlapping paper-stack effect.
2. Transition into a long, editorial invitation page with clear section rhythm and carefully selected imagery.
3. Provide editable venue, maps, calendar details, RSVP, dress code, gallery, quote/story, contributions/gifts and accommodation links when enabled.
4. Keep the invitation easy to scroll on phones. Do not trap normal page scrolling in a small iframe-like window.
5. RSVP and external links must be real. Optional sections can be switched off and rearranged.

## Reference E — Blue Floral Ribbon Wedding (`blue-floral-ribbon-wedding`, ~46 seconds)

### Observed visual language (`WhatsApp Video 2026-12-14 at 16.31.15.mp4`)
- Tall portrait warm-ivory envelope (`#F3ECE0`) with diagonal envelope folds, a fine central vertical seam, recipient/couple names above the ribbon, and a `"TAP TO OPEN"` cue below.
- A horizontal silver-grey satin ribbon tied in a two-loop bow with central knot and angled tails.
- Opening sequence: bow loosens, loops separate, ribbon tails fall downward, individual diagonal/wing folds open outward to reveal a blue-and-white watercolor floral liner, and the portrait invitation rises and settles into the framed blue floral cover (`Laura & Marco` style serif names in an uncluttered central ivory frame with fine double navy border).
- Website: dark navy header bar (`#1B3156`) with circular monogram crest and menu button, compact sticky bottom nav (`HOME`, `LOCATION`, `GIFT LIST`, `RSVP`), warm ivory sections (`#FAF6EE`), wide watercolor floral banner, countdown with illustrated centerpiece, numbered sections (`01 Location`, `02 The Day`, `03 Dress code`, `04 Gift list`, `05 RSVP`, `06 Frequently Asked Questions`), and closing crest.

### Inferred implementation choices
- Countdown centerpiece rendered as a bespoke illustrated tiered wedding cake with blue floral accents (`WeddingCountdown`), alongside Kadi's real map embeds, M-Pesa/gift reveal (`RegistrySection`), and canonical `/api/public/rsvp` form (`RSVPSection`).

## Reference F — Sage Embossed Gatefold Wedding (`sage-embossed-gatefold-wedding`, ~30 seconds)

### Observed visual language (`WhatsApp Video 2026-12-14 at 17.01.49.mp4`)
- Portrait ivory gatefold envelope (`#EFE7D8`) featuring blind-embossed damask scrollwork pressed into two symmetrical front doors meeting at a dark vertical center seam, tied with an olive-sage satin bow (`SatinRibbonBow`).
- Opening sequence: bow releases and falls away, central seam becomes visible, left and right doors swing open independently around their outer vertical hinges (`rotateY(-148deg)` / `rotateY(148deg)`), revealing a sage botanical liner and an oval-framed invitation cover (`#F5F2E6`) with olive branches and script couple names.
- Website: forest-green top header (`#1E3323`), compact bottom nav (`HOME`, `LOCATION`, `GIFTS`, `RSVP`), pale sage vertical striped backgrounds with scalloped ornamental ivory frames for Countdown, Dress Code (with 4 circular colour swatches), and Closing, plus botanical wreath date block, illustrated sage bow & timeline (`02 The Day`), dove-with-letter RSVP header, and FAQ accordion.

### Inferred implementation choices
- Added a pressed ivory rectangular name plaque above the ribbon on the closed gatefold so personalised guest/couple names remain visible prior to untying, while preserving the existing `sage-love-letter` wax-seal theme unchanged.

## Reference G — Silver Lace Rococo Gatefold Wedding (`silver-lace-rococo`, ~35 seconds)

### Observed visual language (`WhatsApp Video 2026-12-14 at 17.23.54.mp4`)
- Portrait pearl-ivory & mist-silver symmetrical gatefold (`aspect-ratio: 0.59`) with raised embroidered floral lace filigree, lower vertical lace balusters, and a pearl-white satin bow across the center.
- Opening sequence: bow loosens and fades out, symmetrical lace gates swing open around outer vertical hinges, translucent white silk side drapery parts smoothly, and a pearl-ivory card framed by an embroidered silver Rococo arch settles into view.
- Website: pearl paper (`#F8F7F5`), silver ink (`#858A92`), slate text (`#393B40`), mini illustrated lace envelope callout, three-column countdown (`DAYS`, `HOURS`, `MINUTES`) flanked by classical floral-draped columns, alternating `"Our Journey"` milestones with delicate line-art illustrations, `"Our Wedding Day"` vertical timeline, an ornate silver Rococo floral cartouche frame wrapping Event Details (`VenueSection` with Google Maps and Add to Calendar), and `"Dress Code"` guest silhouette illustration.

### Inferred implementation choices
- Reuses `EnvelopeRenderer`'s canonical phase timeline and callbacks without rendering `WaxSeal`, and routes `VenueSection`, `RSVPSection`, `RegistrySection`, `GallerySection`, and `FAQSection` through `InvitationSectionsRenderer` with `LaceOrnamentalFrame` wrapping venue/ceremony details.

## Cross-video principles

- Four example visual worlds are different on purpose. Do not merely apply four palettes to the same layout.
- The invitation should look like crafted stationery / illustrated digital art; the creator dashboard should feel like a design studio, not an admin template.
- Use composed typography, deliberate negative space, varied image proportions, hand-authored SVG/CSS ornaments and template-specific decorative assets.
- Use image assets that the host owns or is licensed to use. Do not ship competitor screenshots, TikTok watermarks, competitor logos, or copied proprietary art.
- Add a real template metadata contract: `experienceTheme`, `motionPreset`, palette, typography, liner / seal, section configuration, gallery/media assets and optional audio.
- Use data from the event and the chosen template. Never hard-code a person's name, age, venue, date, URL or RSVP state.
- Motion should be choreographed into phases: sealed / opening / revealed / invitation scroll. Each phase needs a working skip/replay path and must not block access to details or RSVP.
- Audio never autoplays. Honour `prefers-reduced-motion`, keyboard operation, proper focus, alt text and contrast.
- The experience must stay fast and responsive on ordinary phones and uneven connections common in Kenya.
