import { beforeEach, describe, expect, it } from 'vitest';

import { clearSession, restoreSession, saveSession, SESSION_KEY } from './session';
import type { StorageAdapter } from './types';

function createMemoryStorage(): StorageAdapter & { dump: () => Record<string, string> } {
  const data = new Map<string, string>();

  return {
    get: (key) => data.get(key) ?? null,
    set: (key, value) => {
      data.set(key, value);
    },
    remove: (key) => {
      data.delete(key);
    },
    dump: () => Object.fromEntries(data),
  };
}

describe('session', () => {
  let storage: ReturnType<typeof createMemoryStorage>;

  beforeEach(() => {
    storage = createMemoryStorage();
  });

  it('возвращает null, если сессия не сохранялась', () => {
    expect(restoreSession(storage)).toBeNull();
  });

  it('сохраняет и восстанавливает логин без пароля', () => {
    saveSession(storage, 'demo@example.com', true);

    const restored = restoreSession(storage);

    expect(restored).not.toBeNull();
    expect(restored?.login).toBe('demo@example.com');
    expect(restored?.remember).toBe(true);
    expect(JSON.stringify(storage.dump())).not.toContain('Demo123!');
  });

  it('возвращает null при битом JSON', () => {
    storage.set(SESSION_KEY, '{broken');

    expect(restoreSession(storage)).toBeNull();
  });

  it('очищает сессию', () => {
    saveSession(storage, 'demo@example.com', false);
    clearSession(storage);

    expect(restoreSession(storage)).toBeNull();
  });
});