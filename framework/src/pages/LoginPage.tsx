import { LoginForm } from '../components/LoginForm';

export function LoginPage() {
  return (
    <section className="auth" aria-labelledby="auth-title">
      <h1 className="auth__title" id="auth-title">
        Вход в аккаунт
      </h1>
      <LoginForm />
    </section>
  );
}