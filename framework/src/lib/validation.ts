import type { Credentials, ValidationResult } from './types';

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;

export const DEMO_CREDENTIALS: Credentials = {
  login: 'demo@example.com',
  password: 'Demo123!',
};

export function validateLogin(raw: string): ValidationResult {
  const login = raw.trim();

  if (login.length === 0) {
    return { valid: false, message: 'Введите email.' };
  }

  if (!EMAIL_PATTERN.test(login)) {
    return { valid: false, message: 'Введите корректный email, например demo@example.com.' };
  }

  return { valid: true, message: '' };
}

export function validatePassword(password: string): ValidationResult {
  if (password.length === 0) {
    return { valid: false, message: 'Введите пароль.' };
  }

  if (password.length < 8) {
    return { valid: false, message: 'Пароль должен содержать минимум 8 символов.' };
  }

  if (!/[0-9]/.test(password)) {
    return { valid: false, message: 'Пароль должен содержать хотя бы одну цифру.' };
  }

  if (!/[A-ZА-ЯЁ]/.test(password)) {
    return { valid: false, message: 'Пароль должен содержать хотя бы одну заглавную букву.' };
  }

  if (!/[a-zа-яё]/.test(password)) {
    return { valid: false, message: 'Пароль должен содержать хотя бы одну строчную букву.' };
  }

  return { valid: true, message: '' };
}

export function checkCredentials(
  input: Credentials,
  expected: Credentials = DEMO_CREDENTIALS,
): boolean {
  const loginMatches = input.login.trim().toLowerCase() === expected.login.toLowerCase();

  return loginMatches && input.password === expected.password;
}