import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getTemplateById, TEMPLATES } from '../src/lib/templates/catalogue';
import { buildTemplatePreviewInvitationConfig } from '../src/lib/invitations/config';
import {
  BLUE_FLORAL_TIMELINE,
  SAGE_GATEFOLD_TIMELINE,
  resolveOpeningExperienceConfig,
} from '../src/components/animation/ribbon/timelines';
import { resolveEnvelopeMotionStyle } from '../src/components/animation/EnvelopeRenderer';

test('Ribbon & Lace Wedding Experiences - catalogue registration and distinct themes', () => {
  const blueFloral = getTemplateById('blue-floral-ribbon-wedding');
  const sageGatefold = getTemplateById('sage-embossed-gatefold-wedding');
  const silverLace = getTemplateById('silver-lace-rococo');
  const legacySage = getTemplateById('sage-love-letter');

  assert.ok(blueFloral, 'blue-floral-ribbon-wedding exists in catalogue');
  assert.ok(sageGatefold, 'sage-embossed-gatefold-wedding exists in catalogue');
  assert.ok(silverLace, 'silver-lace-rococo exists in catalogue');
  assert.ok(legacySage, 'existing sage-love-letter theme remains preserved');

  assert.equal(blueFloral.experienceTheme, 'blue-floral-ribbon');
  assert.equal(sageGatefold.experienceTheme, 'sage-embossed-gatefold');
  assert.equal(silverLace.experienceTheme, 'silver-lace-rococo');
  assert.equal(legacySage.experienceTheme, 'sage-love-letter');

  assert.equal(blueFloral.category, 'wedding');
  assert.equal(sageGatefold.category, 'wedding');
  assert.equal(silverLace.category, 'wedding');

  // Unique hero images across the entire catalogue
  const heroKeys = TEMPLATES.map((t) => t.sampleData.heroImage.split('?')[0]);
  assert.equal(new Set(heroKeys).size, heroKeys.length);
});

test('Ribbon & Gatefold Opening Mechanisms - strongly typed configuration & timelines', () => {
  const blueFloral = getTemplateById('blue-floral-ribbon-wedding');
  const sageGatefold = getTemplateById('sage-embossed-gatefold-wedding');
  const savannah = getTemplateById('savannah-twilight');
  const silverLace = getTemplateById('silver-lace-rococo');

  assert.ok(blueFloral && sageGatefold && savannah && silverLace);

  const blueConfig = resolveOpeningExperienceConfig(blueFloral);
  assert.equal(blueConfig.mechanism, 'blue-floral-fold');
  assert.equal(blueConfig.ribbon, 'silver-satin');
  assert.ok(blueConfig.durationMs >= 4000);

  const sageConfig = resolveOpeningExperienceConfig(sageGatefold);
  assert.equal(sageConfig.mechanism, 'sage-gatefold');
  assert.equal(sageConfig.ribbon, 'sage-satin');
  assert.ok(sageConfig.durationMs >= 4000);

  const classicConfig = resolveOpeningExperienceConfig(savannah);
  assert.equal(classicConfig.mechanism, 'classic-wax-flap');

  assert.equal(resolveEnvelopeMotionStyle(silverLace), 'minimal-fade');

  assert.equal(BLUE_FLORAL_TIMELINE[0].phase, 'ribbon-release');
  assert.equal(BLUE_FLORAL_TIMELINE[1].phase, 'folds-opening');
  assert.equal(BLUE_FLORAL_TIMELINE[BLUE_FLORAL_TIMELINE.length - 1].phase, 'site-transition');

  assert.equal(SAGE_GATEFOLD_TIMELINE[0].phase, 'ribbon-release');
  assert.equal(SAGE_GATEFOLD_TIMELINE[1].phase, 'gatefold-opening');
  assert.equal(SAGE_GATEFOLD_TIMELINE[SAGE_GATEFOLD_TIMELINE.length - 1].phase, 'site-transition');
});

test('Ribbon & Lace Wedding Experiences - canonical preview configs preserve functional data', () => {
  for (const id of ['blue-floral-ribbon-wedding', 'sage-embossed-gatefold-wedding', 'silver-lace-rococo']) {
    const tpl = getTemplateById(id);
    assert.ok(tpl);
    const config = buildTemplatePreviewInvitationConfig(tpl, { guestName: 'Hon. & Mrs. Anyango' });
    assert.equal(config.event.templateId, id);
    assert.ok(config.event.programmeSchedule && config.event.programmeSchedule.length > 0);
    assert.ok(config.event.faqItems && config.event.faqItems.length > 0);
    assert.ok(config.event.venue && config.event.city);
    assert.ok(config.sectionOrder && config.sectionOrder.includes('rsvp'));
  }

  const silverTpl = getTemplateById('silver-lace-rococo');
  const silverConfig = buildTemplatePreviewInvitationConfig(silverTpl);
  assert.ok(
    silverConfig.event.ourStoryMilestones && silverConfig.event.ourStoryMilestones.length >= 3,
    'Silver Lace Rococo includes multi-chapter Our Journey milestones'
  );
});

test('Silver Lace Rococo - uses CSS Modules, omits WaxSeal, and keeps VenueSection inside LaceOrnamentalFrame', () => {
  const gatefoldSrc = readFileSync(new URL('../src/components/animation/SilverLaceGatefold.tsx', import.meta.url), 'utf8');
  const envelopeSrc = readFileSync(new URL('../src/components/animation/EnvelopeRenderer.tsx', import.meta.url), 'utf8');
  const sectionsSrc = readFileSync(new URL('../src/components/invitations/InvitationSectionsRenderer.tsx', import.meta.url), 'utf8');

  assert.doesNotMatch(gatefoldSrc, /<WaxSeal|import.*WaxSeal/, 'SilverLaceGatefold must not render WaxSeal');
  assert.match(gatefoldSrc, /SilverLaceGatefold\.module\.css/);
  assert.match(envelopeSrc, /theme === 'silver-lace-rococo'/);
  assert.match(sectionsSrc, /LaceOrnamentalFrame/);
  assert.match(sectionsSrc, /CountdownIllustration/);
});
