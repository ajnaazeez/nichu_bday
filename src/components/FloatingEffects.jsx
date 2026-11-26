import React, { useMemo } from 'react';

export default function FloatingEffects() {
  const elements = useMemo(() => {
    const items = [];
    const symbols = ['❤', '♡', '✦', '❀', '✧', '🦋'];
    for (let i = 0; i < 24; i++) {
      items.push({
        id: i,
        symbol: symbols[i % symbols.length],
        left: `${(i * 4.2 + (i % 3) * 5) % 96 + 2}%`,
        size: 14 + (i % 5) * 4,
        duration: 14 + (i % 6) * 3,
        delay: -(i * 1.5),
        opacity: 0.25 + (i % 4) * 0.1,
      });
    }
    return items;
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((item) => (
        <span
          key={item.id}
          className="absolute bottom-[-40px] text-blush-400 select-none animate-float-up"
          style={{
            left: item.left,
            fontSize: `${item.size}px`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
            opacity: item.opacity,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}
