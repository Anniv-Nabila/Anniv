'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Gift } from './gift-grid';

interface GiftCardProps {
  gift: Gift;
  onSelect: () => void;
}

export default function GiftCard({ gift, onSelect }: GiftCardProps) {
  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col border-0 bg-card hover:bg-primary/5 cursor-pointer"
      onClick={onSelect}
    >
      {/* Image container */}
      <div className="relative w-full h-48 overflow-hidden">
        <img 
          src={gift.image} 
          alt={gift.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-serif text-xl font-bold text-foreground mb-2">
          {gift.name}
        </h3>
        <p className="text-muted-foreground text-sm flex-1">
          {gift.description}
        </p>
      </div>
    </Card>
  );
}
