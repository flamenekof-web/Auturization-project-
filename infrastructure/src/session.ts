import type { SessionData, StorageAdapter } from './types';

export const SESSION_KEY = 'auth-demo-session';

export function saveSession(
  storage: StorageAdapter,
  login: string,
  remember: boolean,
): SessionData {
  const data: SessionData = {
    login,
    remember,
    savedAt: new Date().toISOString(),
  };

  storage.set(SESSION_KEY, JSON.stringify(data));

  return data;
}

export function restoreSession(storage: StorageAdapter): SessionData | null {
  const raw = storage.get(SESSION_KEY);

  if (raw === null) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);

    return isSessionData(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function clearSession(storage: StorageAdapter): void {
  storage.remove(SESSION_KEY);
}

function isSessionData(value: unknown): value is SessionData {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.login === 'string' &&
    typeof candidate.remember === 'boolean' &&
    typeof candidate.savedAt === 'string'
  );
}