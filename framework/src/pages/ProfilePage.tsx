import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { fetchProfileApi } from '../api/authApi';
import { useAuthStore } from '../store/authStore';

export function ProfilePage() {
  const login = useAuthStore((state) => state.login);
  const token = useAuthStore((state) => state.token);
  const remember = useAuthStore((state) => state.remember);
  const logout = useAuthStore((state) => state.logout);

  const [profile, setProfile] = useState<{ login: string; registeredAt: string } | null>(null);

  useEffect(() => {
    if (token === null) {
      return;
    }

    let cancelled = false;

    void fetchProfileApi(token)
      .then((data) => {
        if (!cancelled) {
          setProfile(data);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [token]);

  if (token === null || login === null) {
    return <Navigate to="/login" replace />;
  }

  return (
    <section className="auth" aria-labelledby="profile-title">
      <h1 className="auth__title" id="profile-title">
        Профиль
      </h1>

      <p className="profile-row">
        Логин: <strong>{login}</strong>
      </p>
      <p className="profile-row">
        Токен: <code>{token.slice(0, 14)}…</code>
      </p>
      <p className="profile-row">
        Сессия: {remember ? 'localStorage (между запусками)' : 'sessionStorage (до закрытия вкладки)'}
      </p>
      <p className="profile-row">{profile ? `Регистрация: ${profile.registeredAt}` : 'Загружаем профиль…'}</p>

      <button className="button" type="button" onClick={logout}>
        Выйти
      </button>
    </section>
  );
}