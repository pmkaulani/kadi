import type { TemplateDefinition, OpeningExperienceConfig } from '@/lib/templates/types';
import type { EventDesignEntity } from '@/lib/db/types';

export type BlueFloralPhase =
  | 'closed'
  | 'ribbon-release'
  | 'folds-opening'
  | 'liner-reveal'
  | 'card-emerging'
  | 'cover-settling'
  | 'site-transition';

export type SageGatefoldPhase =
  | 'closed'
  | 'ribbon-release'
  | 'gatefold-opening'
  | 'liner-reveal'
  | 'card-emerging'
  | 'cover-settling'
  | 'site-transition';

export type RibbonPhase = BlueFloralPhase | SageGatefoldPhase;

export const BLUE_FLORAL_TIMELINE = [
  { phase: 'ribbon-release', delayMs: 250 },
  { phase: 'folds-opening', delayMs: 900 },
  { phase: 'liner-reveal', delayMs: 1550 },
  { phase: 'card-emerging', delayMs: 2050 },
  { phase: 'cover-settling', delayMs: 3250 },
  { phase: 'site-transition', delayMs: 4450 },
] as const;

export const SAGE_GATEFOLD_TIMELINE = [
  { phase: 'ribbon-release', delayMs: 250 },
  { phase: 'gatefold-opening', delayMs: 850 },
  { phase: 'liner-reveal', delayMs: 1550 },
  { phase: 'card-emerging', delayMs: 2100 },
  { phase: 'cover-settling', delayMs: 3400 },
  { phase: 'site-transition', delayMs: 4550 },
] as const;

export function resolveOpeningExperienceConfig(
  template: TemplateDefinition,
  _design?: Partial<EventDesignEntity>
): OpeningExperienceConfig {
  if (template.openingConfig) {
    return template.openingConfig;
  }

  if (
    template.experienceTheme === 'blue-floral-ribbon' ||
    template.id === 'blue-floral-ribbon-wedding'
  ) {
    return {
      mechanism: 'blue-floral-fold',
      ribbon: 'silver-satin',
      durationMs: 4450,
    };
  }

  if (
    template.experienceTheme === 'sage-embossed-gatefold' ||
    template.id === 'sage-embossed-gatefold-wedding'
  ) {
    return {
      mechanism: 'sage-gatefold',
      ribbon: 'sage-satin',
      durationMs: 4550,
    };
  }

  return {
    mechanism: 'classic-wax-flap',
    durationMs: 2620,
  };
}
