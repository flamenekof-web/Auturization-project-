import { create } from 'zustand';
import { loginApi } from '../api/authApi';
import type { Credentials, SessionData } from '../types';

const SESSION_KEY = 'auth-demo-session';

type AuthStatus = 'idle' | 'loading' | 'success' | 'error';

interface AuthState {
  status: AuthStatus;
  error: string | null;
  login: string | null;
  token: string | null;
  remember: boolean;
  loginAction: (credentials: Credentials, remember: boolean) => Promise<boolean>;
  logout: () => void;
  restore: () => void;
}

const isSessionData = (value: unknown): value is SessionData => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.login === 'string' &&
    typeof candidate.token === 'string' &&
    typeof candidate.remember === 'boolean' &&
    typeof candidate.savedAt === 'string'
  );
};

const readSession = (): SessionData | null => {
  const raw = localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY);

  if (raw === null) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);

    return isSessionData(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

const writeSession = (data: SessionData, remember: boolean): void => {
  const storage = remember ? localStorage : sessionStorage;

  storage.setItem(SESSION_KEY, JSON.stringify(data));
};

const clearSession = (): void => {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
};

export const useAuthStore = create<AuthState>()((set) => ({
  status: 'idle',
  error: null,
  login: null,
  token: null,
  remember: false,

  loginAction: async (credentials, remember) => {
    set({ status: 'loading', error: null });

    try {
      const session = await loginApi(credentials);

      writeSession({ ...session, remember, savedAt: new Date().toISOString() }, remember);
      set({ status: 'success', login: session.login, token: session.token, remember });

      return true;
    } catch (error) {
      set({
        status: 'error',
        error: error instanceof Error ? error.message : 'Неизвестная ошибка',
      });

      return false;
    }
  },

  logout: () => {
    clearSession();
    set({ status: 'idle', error: null, login: null, token: null, remember: false });
  },

  restore: () => {
    const session = readSession();

    if (session !== null) {
      set({ login: session.login, token: session.token, remember: session.remember });
    }
  },
}));