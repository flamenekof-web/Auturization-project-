const PROVIDERS = ['VK', 'Telegram', 'Google'] as const;

interface SocialButtonsProps {
  onProvider: (provider: string) => void;
}

export function SocialButtons({ onProvider }: SocialButtonsProps) {
  return (
    <div className="social" role="group" aria-label="Вход через социальные сети">
      {PROVIDERS.map((provider) => (
        <button
          key={provider}
          type="button"
          className="social__button"
          aria-label={`Войти через ${provider}`}
          onClick={() => onProvider(provider)}
        >
          {provider}
        </button>
      ))}
    </div>
  );
}