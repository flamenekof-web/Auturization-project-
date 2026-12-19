import type { StorageAdapter } from './types';

export function createBrowserStorage(kind: 'local' | 'session'): StorageAdapter {
  const underlying = kind === 'local' ? window.localStorage : window.sessionStorage;

  return {
    get: (key) => underlying.getItem(key),
    set: (key, value) => underlying.setItem(key, value),
    remove: (key) => underlying.removeItem(key),
  };
}