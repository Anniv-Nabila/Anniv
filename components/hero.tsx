'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

const FRIEND_NAME = 'Nabila'; // Remplacer par le nom de l'ami

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToGifts = () => {
    const giftSection = document.getElementById('gifts-section');
    giftSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/20 -z-10" />
      
      {/* Decorative floating elements */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-accent/20 rounded-full blur-3xl animate-pulse -z-10" />
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-pulse -z-10" />
      <div className="absolute top-1/2 right-20 w-20 h-20 bg-secondary/20 rounded-full blur-3xl animate-pulse -z-10" />

      {/* Main content */}
      <div
        className={`text-center transition-all duration-1000 transform ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        {/* Decorative emoji */}
        <div className="text-6xl mb-8 animate-bounce inline-block">🎉</div>

        {/* Main title */}
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance">
          C'est mon anniversaire,
          <br />
          <span className="text-primary">{FRIEND_NAME}</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-balance">
          Si tu veux m'offrir un cadeau, voici quelques idées 👇
        </p>

        {/* CTA Button */}
        <Button
          onClick={scrollToGifts}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          Voir les idées cadeaux
        </Button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-primary/50"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}
