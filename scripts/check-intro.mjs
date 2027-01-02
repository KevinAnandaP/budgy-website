import assert from 'node:assert/strict';
import {
  INTRO_DURATION_SECONDS,
  shouldPlayHeroIntro
} from '../src/utils/introGuard.ts';

assert.equal(INTRO_DURATION_SECONDS, 3);

// Plays at root '/' and empty pathname '' when at top (scrollY <= 40) and motion allowed
assert.equal(
  shouldPlayHeroIntro({ pathname: '/', scrollY: 0, prefersReducedMotion: false }),
  true
);
assert.equal(
  shouldPlayHeroIntro({ pathname: '', scrollY: 0, prefersReducedMotion: false }),
  true
);
assert.equal(
  shouldPlayHeroIntro({ pathname: '/', scrollY: -1, prefersReducedMotion: false }),
  true
);
assert.equal(
  shouldPlayHeroIntro({ pathname: '/', scrollY: 40, prefersReducedMotion: false }),
  true
);
assert.equal(
  shouldPlayHeroIntro({ pathname: '', scrollY: 40, prefersReducedMotion: false }),
  true
);

// Skips when scrolled past 40px threshold or non-finite scrollY
assert.equal(
  shouldPlayHeroIntro({ pathname: '/', scrollY: 40.1, prefersReducedMotion: false }),
  false
);
assert.equal(
  shouldPlayHeroIntro({ pathname: '/', scrollY: 41, prefersReducedMotion: false }),
  false
);
assert.equal(
  shouldPlayHeroIntro({ pathname: '/', scrollY: 500, prefersReducedMotion: false }),
  false
);
assert.equal(
  shouldPlayHeroIntro({ pathname: '/', scrollY: Number.NaN, prefersReducedMotion: false }),
  false
);
assert.equal(
  shouldPlayHeroIntro({ pathname: '/', scrollY: Number.POSITIVE_INFINITY, prefersReducedMotion: false }),
  false
);

// Skips when prefers-reduced-motion: reduce is active
assert.equal(
  shouldPlayHeroIntro({ pathname: '/', scrollY: 0, prefersReducedMotion: true }),
  false
);
assert.equal(
  shouldPlayHeroIntro({ pathname: '', scrollY: 0, prefersReducedMotion: true }),
  false
);

// Skips on deep-linked module routes and non-root paths
assert.equal(
  shouldPlayHeroIntro({
    pathname: '/modules/multi-wallet',
    scrollY: 0,
    prefersReducedMotion: false
  }),
  false
);
assert.equal(
  shouldPlayHeroIntro({
    pathname: '/modules/budget-planner',
    scrollY: 0,
    prefersReducedMotion: false
  }),
  false
);
assert.equal(
  shouldPlayHeroIntro({
    pathname: '/modules',
    scrollY: 0,
    prefersReducedMotion: false
  }),
  false
);

// Combined skip conditions
assert.equal(
  shouldPlayHeroIntro({
    pathname: '/modules/multi-wallet',
    scrollY: 500,
    prefersReducedMotion: true
  }),
  false
);

console.log('check-intro passed (all intro guard edge cases verified)');
