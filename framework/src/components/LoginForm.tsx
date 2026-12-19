import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { validateLogin, validatePassword } from '../lib/validation';
import type { StatusType } from '../types';
import { CheckboxField } from './CheckboxField';
import { Confetti } from './Confetti';
import { FormStatus } from './FormStatus';
import { PasswordField } from './PasswordFields';
import { SocialButtons } from './SocialButtons';
import { TextField } from './TextField';

export function LoginForm() {
  const navigate = useNavigate();
  const status = useAuthStore((state) => state.status);
  const storeError = useAuthStore((state) => state.error);
  const loginAction = useAuthStore((state) => state.loginAction);

  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [notice, setNotice] = useState<{ message: string; type: StatusType }>({ message: '', type: 'info' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const loginResult = validateLogin(login);
    const passwordResult = validatePassword(password);

    setLoginError(loginResult.message);
    setPasswordError(passwordResult.message);

    if (!loginResult.valid || !passwordResult.valid) {
      setNotice({ message: 'Проверьте правильность заполнения формы.', type: 'error' });
      return;
    }

    const success = await loginAction({ login, password }, remember);

    if (success) {
      setNotice({ message: 'Успешный вход. Переходим в профиль…', type: 'success' });
      setPassword('');
      setTimeout(() => navigate('/profile'), 1200);
    } else {
      setPassword('');
    }
  };

  const message =
    status === 'loading' ? 'Выполняется вход…' : status === 'error' ? (storeError ?? '') : notice.message;
  const type: StatusType = status === 'error' ? 'error' : status === 'loading' ? 'info' : notice.type;

  return (
    <form
      className="form"
      id="login-form"
      noValidate
      onSubmit={(event) => {
        void handleSubmit(event);
      }}
    >
      <SocialButtons
        onProvider={(provider) => setNotice({ message: `Демо: вход через ${provider} не подключён.`, type: 'info' })}
      />

      <p className="separator">
        <span>или</span>
      </p>

      <TextField
        id="login"
        label="Email"
        value={login}
        placeholder="demo@example.com"
        autoComplete="email"
        error={loginError}
        onChange={(value) => {
          setLogin(value);

          if (loginError) {
            setLoginError(validateLogin(value).message);
          }
        }}
      />

      <PasswordField
        id="password"
        label="Пароль"
        value={password}
        placeholder="Demo123!"
        error={passwordError}
        onChange={(value) => {
          setPassword(value);

          if (passwordError) {
            setPasswordError(validatePassword(value).message);
          }
        }}
      />

      <CheckboxField id="remember" label="Сохранять сессию" checked={remember} onChange={setRemember} />

      <button
        className={status === 'loading' ? 'button button--loading' : 'button'}
        type="submit"
        disabled={status === 'loading'}
      >
        <span className="button__text">{status === 'loading' ? 'Проверяем…' : 'Войти'}</span>
      </button>

      <FormStatus message={message} type={type} />
      <Confetti active={status === 'success'} />

      <p className="form-hint">
        Демо-доступ: <strong>demo@example.com</strong> / <strong>Demo123!</strong>
      </p>
    </form>
  );
}