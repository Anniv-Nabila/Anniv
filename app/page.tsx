'use client';

import { useState, useEffect } from 'react';
import Hero from '@/components/hero';
import GiftGrid from '@/components/gift-grid';
import GiftModal from '@/components/gift-modal';
import Confetti from '@/components/confetti';

export default function Page() {
  const [selectedGift, setSelectedGift] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectGift = (gift: any) => {
    setSelectedGift(gift);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedGift(null);
  };

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <Confetti />
      <Hero />
      <GiftGrid onSelectGift={handleSelectGift} />
      <GiftModal gift={selectedGift} isOpen={isModalOpen} onClose={handleCloseModal} />
    </main>
  );
}
