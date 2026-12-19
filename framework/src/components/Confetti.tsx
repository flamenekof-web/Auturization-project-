import { useMemo } from 'react';

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#a855f7'] as const;

interface ConfettiProps {
  active: boolean;
  pieces?: number;
}

export function Confetti({ active, pieces = 90 }: ConfettiProps) {
  const items = useMemo(
    () =>
      Array.from({ length: pieces }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)] ?? '#3b82f6',
        width: 6 + Math.random() * 8,
        height: 10 + Math.random() * 10,
        duration: 2 + Math.random() * 2.5,
        delay: Math.random() * 0.4,
        rotate: Math.random() * 360,
      })),
    [pieces],
  );

  if (!active) {
    return null;
  }

  return (
    <>
      {items.map((item) => (
        <span
          key={item.id}
          className="confetti-piece"
          style={{
            left: `${item.left}vw`,
            background: item.color,
            width: `${item.width}px`,
            height: `${item.height}px`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
            transform: `rotate(${item.rotate}deg)`,
          }}
        />
      ))}
    </>
  );
}