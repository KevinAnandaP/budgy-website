export interface HeroIntroGuardParams {
  pathname: string;
  scrollY: number;
  prefersReducedMotion: boolean;
}

export const INTRO_DURATION_SECONDS = 3.0;
export const INTRO_MAX_SCROLL_Y = 40;

export function shouldPlayHeroIntro({
  pathname,
  scrollY,
  prefersReducedMotion
}: HeroIntroGuardParams): boolean {
  if (prefersReducedMotion) return false;
  if (!Number.isFinite(scrollY) || scrollY > INTRO_MAX_SCROLL_Y) return false;
  return pathname === '/' || pathname === '';
}
