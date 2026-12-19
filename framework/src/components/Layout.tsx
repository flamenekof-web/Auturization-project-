import { Link, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export function Layout() {
  const token = useAuthStore((state) => state.token);

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>

      <header className="page-header">
        <p className="logo">AuthForm</p>
        <nav className="header-nav" aria-label="Основная навигация">
          <Link to="/login">Вход</Link>
          {token !== null ? <Link to="/profile">Профиль</Link> : null}
        </nav>
      </header>

      <main className="page-main" id="main">
        <Outlet />
      </main>

      <footer className="page-footer">
        <small>© 2026 Учебный сквозной проект. Интерактивная форма авторизации (React).</small>
      </footer>
    </>
  );
}