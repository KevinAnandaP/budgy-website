import { FEATURE_MODULES, type FeatureModule } from '../data/budgyContent.ts';

export const DEFAULT_PAGE_TITLE = 'Budgy | Offline Personal Money Tracker for Android';

export function getModulePath(id: string): string {
  return `/modules/${encodeURIComponent(id)}`;
}

export function resolveModuleFromPath(pathname: string): FeatureModule | null {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  const match = normalized.match(/^\/modules\/([^/]+)$/);
  if (!match) return null;
  let id: string;
  try {
    id = decodeURIComponent(match[1]);
  } catch {
    return null;
  }
  return FEATURE_MODULES.find((m) => m.id === id) ?? null;
}

export function isPlainLeftClick(e: {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
}): boolean {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}
