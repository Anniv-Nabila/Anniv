'use client';

import { useState, useEffect } from 'react';
import GiftCard from './gift-card';

export interface Gift {
  id: number;
  name: string;
  description: string;
  emoji: string;
  image: string;
}

const GIFTS: Gift[] = [
{
    id: 1,
    name: 'Umrah',
    description: 'Un voyage spirituel inoubliable pour renforcer ta foi',
    emoji: '🕋',
    image: '/gifts/umrah.webp',
  },
  {
    id: 2,
    name: 'Lamborghini Urus',
    description: 'Le SUV de luxe ultime alliant puissance et élégance',
    emoji: '🏎️',
    image: '/gifts/urus.webp',
  },
  {
    id: 3,
    name: 'Argent',
    description: 'Pour profiter de la vie',
    emoji: '💰',
    image: '/gifts/cash.jpeg',
  },
  {
    id: 4,
    name: 'Bijoux',
    description: 'Des pièces précieuses qui illumineront ton quotidien',
    emoji: '💎',
    image: '/gifts/gold.jpeg',
  },

];

interface GiftGridProps {
  onSelectGift: (gift: Gift) => void;
}

export default function GiftGrid({ onSelectGift }: GiftGridProps) {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    GIFTS.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards((prev) => [...prev, index]);
      }, index * 100);
    });
  }, []);

  return (
    <section id="gifts-section" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section title */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Idées Cadeaux ✨
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Si quelqu'un veut me faire un cadeau, voici quelques idées 😊
          </p>
        </div>

        {/* Gift cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GIFTS.map((gift, index) => (
            <div
              key={gift.id}
              className={`transition-all duration-500 transform ${
                visibleCards.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
            >
              <GiftCard gift={gift} onSelect={() => onSelectGift(gift)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
