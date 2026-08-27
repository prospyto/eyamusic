'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { Language } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';

interface FAQSectionProps {
  lang: Language;
}

export function FAQSection({ lang }: FAQSectionProps) {
  const t = TRANSLATIONS[lang].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: lang === 'fr' 
        ? 'Combien de temps faut-il pour recevoir ma chanson ?'
        : 'How long does it take to get my custom song?',
      a: lang === 'fr'
        ? 'La composition par notre IA prend moins de 2 minutes ! Vous pouvez écouter le résultat immédiatement en ligne, lire les paroles et télécharger votre pochette personnalisée.'
        : 'Generation takes less than 2 minutes! You can immediately listen to your song online, read synced lyrics, and download your personalized album cover.'
    },
    {
      q: lang === 'fr'
        ? 'Quels détails dois-je donner pour que la chanson soit réussie ?'
        : 'What details should I provide to get the best result?',
      a: lang === 'fr'
        ? 'Indiquez le prénom de la personne, votre relation, l\'occasion, et surtout 2 ou 3 anecdotes concrètes (un voyage mémorable, son rire, son plat préféré, une blague récurrente). Plus vous êtes précis, plus la chanson touchera en plein cœur.'
        : 'Provide their name, your relationship, the occasion, and 2-3 real life memories (a memorable trip, a funny inside joke, their favorite catchphrase). The more personal details you share, the more emotional the track!'
    },
    {
      q: lang === 'fr'
        ? 'Quels sont les styles musicaux disponibles ?'
        : 'What musical styles are available on Pito Song?',
      a: lang === 'fr'
        ? 'Nous proposons l\'Afrobeat, l\'Amapiano, le Zouglou Ivoirien, l\'Acoustique guitare/piano, le Gospel & Soul, le R&B romantique, le Reggae et la Pop moderne.'
        : 'We feature Afrobeat, Amapiano, Ivorian Zouglou, Acoustic guitar/piano, Gospel & Soul, Romantic R&B, Reggae, and modern Pop.'
    },
    {
      q: lang === 'fr'
        ? 'Puis-je offrir et partager la chanson sur WhatsApp ou les réseaux ?'
        : 'Can I share and gift the song on WhatsApp or social media?',
      a: lang === 'fr'
        ? 'Oui, absolument ! Vous recevez un lien de partage dédié que vous pouvez envoyer par message, ainsi que le texte des paroles et la pochette d\'album personnalisée à projeter en soirée.'
        : 'Yes, absolutely! You get a private share link to send via WhatsApp, plus full lyrics and the personalized album artwork to display at parties.'
    },
    {
      q: lang === 'fr'
        ? 'Quels sont les moyens de paiement acceptés ?'
        : 'What payment methods are supported?',
      a: lang === 'fr'
        ? 'Nous acceptons toutes les Cartes Bancaires (Visa, Mastercard), ainsi que le Mobile Money (Orange Money, MTN MoMo, Wave, Moov Money) et PayPal avec un chiffrement bancaire sécurisé.'
        : 'We accept all major credit cards (Visa, Mastercard), Mobile Money (Orange, MTN, Wave, Moov) and PayPal with bank-level encryption.'
    }
  ];

  return (
    <section id="faq" className="relative bg-stone-950 py-20 sm:py-28 border-t border-stone-900 overflow-hidden">
      
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400 mb-4">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{t.tag}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-400">
            {t.subtitle}
          </p>
        </div>

        {/* Accordion FAQ items */}
        <div className="mt-14 space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-stone-800 bg-stone-900/60 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between p-6 text-left font-bold text-base sm:text-lg text-white hover:text-amber-400 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-amber-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="border-t border-stone-850 px-6 pb-6 pt-3 text-sm text-stone-300 leading-relaxed font-sans"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
