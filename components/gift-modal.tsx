'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Gift } from './gift-grid';

interface GiftModalProps {
  gift: Gift | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function GiftModal({ gift, isOpen, onClose }: GiftModalProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(onClose, 300);
  };

  const copyDetails = () => {
    if (!gift) return;
    const text = `${gift.name}\n${gift.description}`;
    navigator.clipboard.writeText(text);
    alert('Détails copiés dans le presse-papiers!');
  };

  if (!isOpen || !gift) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 z-40 ${
          isAnimating ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center p-4 z-50 pointer-events-none">
        <Card
          className={`w-full max-w-md bg-card border-0 shadow-2xl transition-all duration-300 transform pointer-events-auto ${
            isAnimating
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-95'
          }`}
        >
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 hover:bg-secondary/50 rounded-lg transition-colors"
            aria-label="Fermer"
          >
            <svg className="w-6 h-6 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Image */}
          <div className="w-full h-48 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-8xl">
            {gift.emoji}
          </div>

          {/* Content */}
          <div className="p-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-2">
              {gift.name}
            </h2>
            <p className="text-muted-foreground mb-8 text-lg">
              {gift.description}
            </p>

            {/* Action buttons */}
            <div className="space-y-3">
              <Button
                onClick={copyDetails}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                📋 Copier les détails
              </Button>
              <Button
                onClick={handleClose}
                variant="outline"
                className="w-full bg-transparent"
              >
                Fermer
              </Button>
            </div>

            {/* Contact note */}
            <div className="mt-6 p-4 bg-secondary/30 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Tu peux aussi m'envoyer un message pour en parler!
              </p>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
