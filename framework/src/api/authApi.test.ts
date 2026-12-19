import { describe, expect, it } from 'vitest';
import { AuthApiError, loginApi } from './authApi';

describe('loginApi', () => {
  it('возвращает сессию для демо-пары', async () => {
    const session = await loginApi({ login: 'demo@example.com', password: 'Demo123!' });

    expect(session.login).toBe('demo@example.com');
    expect(session.token).toMatch(/^demo-token-/);
  });

  it('кидает AuthApiError для неверного пароля', async () => {
    await expect(loginApi({ login: 'demo@example.com', password: 'Wrong123!' })).rejects.toBeInstanceOf(
      AuthApiError,
    );
  });
});