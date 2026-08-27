'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageCircle, Quote, Heart, CheckCircle2 } from 'lucide-react';
import { Language } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';

interface TestimonialsSectionProps {
  lang: Language;
}

export function TestimonialsSection({ lang }: TestimonialsSectionProps) {
  const t = TRANSLATIONS[lang].testimonials;

  const reviews = [
    {
      id: 1,
      author: 'Mélanie K.',
      location: 'Paris, France',
      occasion: '30 ans de ma sœur',
      avatar: 'https://picsum.photos/seed/melaniek/150/150',
      rating: 5,
      genre: 'Afrobeat',
      quote: lang === 'fr' 
        ? '« J\'ai commandé une chanson Afrobeat pour les 30 ans de ma sœur Sarah avec nos souvenirs d\'enfance. Quand le morceau est passé en pleine soirée, tout le monde s\'est levé pour danser et elle a fondu en larmes de joie ! Le meilleur cadeau de ma vie. »'
        : '« I created an Afrobeat song for my sister\'s 30th birthday with our childhood memories. When the track played at the party, everyone jumped up to dance and she cried tears of joy! Best gift ever. »'
    },
    {
      id: 2,
      author: 'Ibrahim & Aïcha',
      location: 'Abidjan, Côte d\'Ivoire',
      occasion: 'Mariage religieux',
      avatar: 'https://picsum.photos/seed/ibrahimaicha/150/150',
      rating: 5,
      genre: 'Zouglou',
      quote: lang === 'fr'
        ? '« Un hymne Zouglou d\'une puissance incroyable pour notre ouverture de bal ! Les paroles citaient exactement la façon dont on s\'est rencontrés. Tous nos invités nous ont demandé qui était l\'artiste derrière ce tube ! »'
        : '« An unbelievable Zouglou anthem for our wedding first dance! The lyrics told our exact love story. All our guests were asking who the producer was! »'
    },
    {
      id: 3,
      author: 'Marc D.',
      location: 'Montréal, Canada',
      occasion: 'Anniversaire de mariage',
      avatar: 'https://picsum.photos/seed/marcd/150/150',
      rating: 5,
      genre: 'R&B / Soul',
      quote: lang === 'fr'
        ? '« 10 ans de mariage fêtés avec une chanson R&B acoustique personnalisée pour ma femme. La voix, le texte poétique, les rimes... C\'était tellement émouvant. Merci Pito Song pour ce service magique. »'
        : '« Celebrated our 10th anniversary with a custom acoustic R&B song for my wife. The poetic rhymes and melodies brought her to tears. Thank you Pito Song! »'
    }
  ];

  return (
    <section id="testimonials" className="relative bg-stone-950 py-20 sm:py-28 border-t border-stone-900 overflow-hidden">
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400 mb-4">
            <Star className="h-3.5 w-3.5 fill-amber-400" />
            <span>{t.tag}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-400">
            {t.subtitle}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-stone-800 bg-stone-900/70 p-7 shadow-xl backdrop-blur-sm flex flex-col justify-between"
            >
              <div>
                {/* Stars & Tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="rounded-md bg-stone-800/80 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                    {rev.genre}
                  </span>
                </div>

                <p className="text-sm text-stone-300 leading-relaxed font-sans italic">
                  {rev.quote}
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-6 flex items-center gap-3.5 pt-4 border-t border-stone-800/80">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-amber-500/30"
                />
                <div>
                  <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
                    {rev.author}
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  </h4>
                  <p className="text-xs text-stone-400">
                    {rev.location} • {rev.occasion}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
