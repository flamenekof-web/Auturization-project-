import { checkCredentials } from '../lib/validation';
import type { Credentials } from '../types';

export interface AuthSession {
  token: string;
  login: string;
}

export class AuthApiError extends Error {}

const LATENCY_MS = 900;

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

export async function loginApi(credentials: Credentials): Promise<AuthSession> {
  await delay(LATENCY_MS);

  if (!checkCredentials(credentials)) {
    throw new AuthApiError('Неверный логин или пароль.');
  }

  return {
    token: `demo-token-${Math.random().toString(36).slice(2, 10)}`,
    login: credentials.login.trim(),
  };
}

export async function fetchProfileApi(token: string): Promise<{ login: string; registeredAt: string }> {
  await delay(400);

  if (!token.startsWith('demo-token-')) {
    throw new AuthApiError('Сессия недействительна.');
  }

  return { login: 'demo@example.com', registeredAt: '2026-01-01' };
}