import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { LoginForm } from './LoginForm';
import { useAuthStore } from '../store/authStore';

const renderForm = () =>
  render(
    <MemoryRouter>
      <LoginForm />
    </MemoryRouter>,
  );

describe('LoginForm', () => {
  beforeEach(() => {
    useAuthStore.setState({ status: 'idle', error: null, login: null, token: null, remember: false });
    localStorage.clear();
    sessionStorage.clear();
  });

  it('показывает ошибки для пустых полей', async () => {
    const user = userEvent.setup();
    renderForm();

    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(await screen.findByText('Введите email.')).toBeInTheDocument();
    expect(screen.getByText('Введите пароль.')).toBeInTheDocument();
  });

  it('показывает ошибку сервера для неверной пары', async () => {
    const user = userEvent.setup();
    renderForm();

    await user.type(screen.getByLabelText('Email'), 'demo@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'Wrong123!');
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    expect(await screen.findByText('Неверный логин или пароль.', undefined, { timeout: 3000 })).toBeInTheDocument();
  });

  it('успешный вход обновляет store и сохраняет сессию', async () => {
    const user = userEvent.setup();
    renderForm();

    await user.type(screen.getByLabelText('Email'), 'demo@example.com');
    await user.type(screen.getByLabelText('Пароль'), 'Demo123!');
    await user.click(screen.getByLabelText('Сохранять сессию'));
    await user.click(screen.getByRole('button', { name: 'Войти' }));

    await waitFor(() => expect(useAuthStore.getState().token).not.toBeNull(), { timeout: 3000 });
    expect(localStorage.getItem('auth-demo-session')).not.toBeNull();
  });
});