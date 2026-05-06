"use client";

import { useEffect, useState } from "react";

const emojis = ["💌", "🌹", "✨", "🌸", "🕊️"];

interface EmojiItem {
  id: number;
  emoji: string;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: string;
}

export default function FloatingEmojis() {
  const [items, setItems] = useState<EmojiItem[]>([]);

  useEffect(() => {
    // Generate random positions only on the client to avoid hydration mismatch
    const newItems: EmojiItem[] = Array.from({ length: 15 }).map((_, i) => {
      const delayClasses = ["", "animate-float-delay-1", "animate-float-delay-2", "animate-float-delay-3"];
      const durationClasses = ["animate-float-slow", "animate-float-medium"];
      
      return {
        id: i,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 1.5 + 1, // 1rem to 2.5rem
        duration: Math.random() * 4 + 4, // 4s to 8s
        delay: delayClasses[Math.floor(Math.random() * delayClasses.length)],
      };
    });

    setItems(newItems);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
      {items.map((item) => (
        <div
          key={item.id}
          className={`absolute animate-float-slow ${item.delay}`}
          style={{
            left: `${item.left}%`,
            top: `${item.top}%`,
            fontSize: `${item.size}rem`,
            animationDuration: `${item.duration}s`,
          }}
        >
          {item.emoji}
        </div>
      ))}
    </div>
  );
}
