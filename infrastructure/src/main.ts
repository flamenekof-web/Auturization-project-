import './styles.css';

import { createBrowserStorage } from './browserStorage';
import { restoreSession, saveSession } from './session';
import { checkCredentials, validateLogin, validatePassword } from './validation';
import type { StatusType, ValidationResult } from './types';

const CONFETTI_PIECES = 90;
const CONFETTI_COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#a855f7'] as const;

function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);

  if (element === null) {
    throw new Error(`Элемент #${id} не найден`);
  }

  return element as T;
}

const form = getElement<HTMLFormElement>('login-form');
const loginInput = getElement<HTMLInputElement>('login');
const passwordInput = getElement<HTMLInputElement>('password');
const loginError = getElement<HTMLParagraphElement>('login-error');
const passwordError = getElement<HTMLParagraphElement>('password-error');
const statusElement = getElement<HTMLParagraphElement>('form-status');
const togglePassword = getElement<HTMLButtonElement>('toggle-password');
const submitButton = getElement<HTMLButtonElement>('submit-button');
const rememberInput = getElement<HTMLInputElement>('remember');

const buttonText = submitButton.querySelector<HTMLSpanElement>('.button__text');

if (buttonText === null) {
  throw new Error('Элемент .button__text не найден');
}

const socialButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.social__button'));

const localStorageAdapter = createBrowserStorage('local');
const sessionStorageAdapter = createBrowserStorage('session');

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const applyValidation = (
  input: HTMLInputElement,
  errorElement: HTMLElement,
  result: ValidationResult,
): void => {
  input.setAttribute('aria-invalid', result.valid ? 'false' : 'true');
  errorElement.textContent = result.message;

  const field = input.closest<HTMLElement>('.field');

  if (field === null) {
    return;
  }

  field.classList.remove('field--invalid');

  if (!result.valid) {
    void field.offsetWidth;
    field.classList.add('field--invalid');
  }
};

const showStatus = (message: string, type: StatusType = 'info'): void => {
  statusElement.textContent = message;
  statusElement.className = `form-status form-status--${type}`;
};

const setButtonLoading = (isLoading: boolean): void => {
  submitButton.disabled = isLoading;
  submitButton.classList.toggle('button--loading', isLoading);
  buttonText.textContent = isLoading ? 'Проверяем…' : 'Войти';
};

function createConfetti(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  for (let i = 0; i < CONFETTI_PIECES; i += 1) {
    const piece = document.createElement('span');
    const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];

    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = color ?? '#3b82f6';
    piece.style.width = `${6 + Math.random() * 8}px`;
    piece.style.height = `${10 + Math.random() * 10}px`;
    piece.style.animationDuration = `${2 + Math.random() * 2.5}s`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;

    document.body.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 5000);
  }
}

const savedSession = restoreSession(localStorageAdapter) ?? restoreSession(sessionStorageAdapter);

if (savedSession !== null) {
  loginInput.value = savedSession.login;
  rememberInput.checked = savedSession.remember;
  showStatus(`Найден сохранённый логин: ${savedSession.login}. Пароль не сохранялся.`, 'info');
}

togglePassword.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';

  passwordInput.type = isHidden ? 'text' : 'password';
  togglePassword.textContent = isHidden ? 'Скрыть' : 'Показать';
  togglePassword.setAttribute('aria-pressed', String(isHidden));
});

loginInput.addEventListener('blur', () => {
  applyValidation(loginInput, loginError, validateLogin(loginInput.value));
});

passwordInput.addEventListener('blur', () => {
  applyValidation(passwordInput, passwordError, validatePassword(passwordInput.value));
});

loginInput.addEventListener('input', () => {
  if (loginInput.getAttribute('aria-invalid') === 'true') {
    applyValidation(loginInput, loginError, validateLogin(loginInput.value));
  }
});

passwordInput.addEventListener('input', () => {
  if (passwordInput.getAttribute('aria-invalid') === 'true') {
    applyValidation(passwordInput, passwordError, validatePassword(passwordInput.value));
  }
});

rememberInput.addEventListener('change', () => {
  showStatus(
    rememberInput.checked
      ? 'Сессия будет сохранена между запусками браузера. В демо сохраняется только логин.'
      : 'Сессия будет действовать только до закрытия вкладки. В демо сохраняется только логин.',
    'info',
  );
});

for (const button of socialButtons) {
  button.addEventListener('click', () => {
    showStatus(`Демо: вход через ${button.dataset.provider ?? 'провайдер'} не подключён.`, 'info');
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const loginResult = validateLogin(loginInput.value);
  const passwordResult = validatePassword(passwordInput.value);

  applyValidation(loginInput, loginError, loginResult);
  applyValidation(passwordInput, passwordError, passwordResult);

  if (!loginResult.valid || !passwordResult.valid) {
    showStatus('Проверьте правильность заполнения формы.', 'error');
    (loginResult.valid ? passwordInput : loginInput).focus();
    return;
  }

  setButtonLoading(true);
  showStatus('Выполняется вход…', 'info');

  await delay(900);

  const login = loginInput.value.trim();
  const password = passwordInput.value;

  if (checkCredentials({ login, password })) {
    const adapter = rememberInput.checked ? localStorageAdapter : sessionStorageAdapter;

    saveSession(adapter, login, rememberInput.checked);
    showStatus(`Успешный вход. Сохранён логин: ${login}. Пароль не сохранялся.`, 'success');
    createConfetti();
  } else {
    showStatus('Неверный логин или пароль.', 'error');
  }

  passwordInput.value = '';
  applyValidation(passwordInput, passwordError, { valid: true, message: '' });
  setButtonLoading(false);
});