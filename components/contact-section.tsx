'use client';

import { Button } from '@/components/ui/button';

// Configuration - À personnaliser
const CONTACT_CONFIG = {
  whatsapp: '+33612345678', // Remplacer par ton numéro
  instagram: '@toninstagram', // Remplacer par ton handle
  email: 'ton.email@example.com', // Remplacer par ton email
};

export default function ContactSection() {
  const copyPhoneNumber = () => {
    navigator.clipboard.writeText(CONTACT_CONFIG.whatsapp.replace('+', ''));
    alert('Numéro copié dans le presse-papiers!');
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent('Salut! Je viens de voir tes idées cadeaux 🎉');
    window.open(`https://wa.me/${CONTACT_CONFIG.whatsapp.replace(/\D/g, '')}?text=${message}`, '_blank');
  };

  const openInstagram = () => {
    window.open(`https://instagram.com/${CONTACT_CONFIG.instagram.replace('@', '')}`, '_blank');
  };

  const openEmail = () => {
    window.location.href = `mailto:${CONTACT_CONFIG.email}`;
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Me Contacter 💌
          </h2>
          <p className="text-muted-foreground text-lg">
            Pour des questions ou pour en parler, contacte-moi par:
          </p>
        </div>

        {/* Contact buttons grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {/* WhatsApp */}
          <Button
            onClick={openWhatsApp}
            className="h-16 text-lg bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <span className="mr-2">💬</span>
            WhatsApp
          </Button>

          {/* Instagram */}
          <Button
            onClick={openInstagram}
            className="h-16 text-lg bg-gradient-to-r from-pink-400 to-pink-600 hover:from-pink-500 hover:to-pink-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <span className="mr-2">📸</span>
            Instagram
          </Button>

          {/* Email */}
          <Button
            onClick={openEmail}
            className="h-16 text-lg bg-gradient-to-r from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <span className="mr-2">✉️</span>
            Email
          </Button>
        </div>

        {/* Copy phone number */}
        <div className="bg-card rounded-xl p-8 border border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-foreground font-semibold mb-2">
                Ou appelle-moi directement:
              </p>
              <p className="text-muted-foreground font-mono text-lg">
                {CONTACT_CONFIG.whatsapp}
              </p>
            </div>
            <Button
              onClick={copyPhoneNumber}
              variant="outline"
              className="rounded-lg bg-transparent"
            >
              📋 Copier le numéro
            </Button>
          </div>
        </div>

        {/* Footer message */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground text-lg">
            Merci de rendre mon anniversaire spécial! 🎂✨
          </p>
        </div>
      </div>
    </section>
  );
}
