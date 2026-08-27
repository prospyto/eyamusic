'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Cake, 
  Heart, 
  Crown, 
  GraduationCap, 
  Sparkles, 
  Calendar,
  Gift,
  ArrowRight
} from 'lucide-react';
import { Language, OccasionId } from '@/types/izimelo';
import { OCCASIONS } from '@/lib/sampleSongs';

interface OccasionsSectionProps {
  lang: Language;
  onSelectOccasion: (occId: OccasionId) => void;
}

export function OccasionsSection({ lang, onSelectOccasion }: OccasionsSectionProps) {
  return (
    <section id="occasions" className="relative bg-stone-950 py-20 sm:py-28 border-t border-stone-900 overflow-hidden">
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400 mb-4">
            <Gift className="h-3.5 w-3.5" />
            <span>{lang === 'fr' ? 'POUR CHAQUE MOMENT' : 'FOR EVERY OCCASION'}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl tracking-tight">
            {lang === 'fr' ? 'Le cadeau parfait pour marquer les esprits' : 'The ultimate emotional gift for every milestone'}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-400">
            {lang === 'fr' 
              ? 'Offrez plus qu\'un simple objet : une chanson inoubliable gravée dans les mémoires.' 
              : 'Gift more than an item: a timeless, custom soundtrack of their life.'}
          </p>
        </div>

        {/* Occasions Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OCCASIONS.map((occ, idx) => (
            <motion.div
              key={occ.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              onClick={() => onSelectOccasion(occ.id)}
              className="group relative rounded-3xl border border-stone-800/80 bg-stone-900/60 p-7 shadow-xl transition-all duration-300 hover:border-amber-500/60 hover:bg-stone-850 hover:scale-[1.02] cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 group-hover:scale-110 transition-transform">
                    {occ.id === 'birthday' && <Cake className="h-6 w-6" />}
                    {occ.id === 'romance' && <Heart className="h-6 w-6" />}
                    {occ.id === 'wedding' && <Crown className="h-6 w-6" />}
                    {occ.id === 'tribute' && <Sparkles className="h-6 w-6" />}
                    {occ.id === 'success' && <GraduationCap className="h-6 w-6" />}
                    {occ.id === 'mothers_day' && <Heart className="h-6 w-6" />}
                  </div>

                  <span className="rounded-full bg-stone-800/80 px-3 py-1 text-[11px] font-semibold text-stone-300">
                    {occ.popularGenre.toUpperCase()}
                  </span>
                </div>

                <h3 className="mt-6 font-bold text-xl text-white group-hover:text-amber-300 transition-colors">
                  {occ.name[lang]}
                </h3>

                <p className="mt-2 text-sm text-stone-300 leading-relaxed font-medium">
                  {occ.subtitle[lang]}
                </p>

                <div className="mt-4 rounded-xl bg-stone-950/60 p-3 border border-stone-850 text-xs text-stone-400 italic">
                  &ldquo;{occ.placeholderAnecdote[lang]}&rdquo;
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between pt-4 border-t border-stone-800/80 text-xs font-bold text-amber-400 group-hover:text-amber-300">
                <span>{lang === 'fr' ? 'Créer une chanson pour cette occasion' : 'Create song for this occasion'}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
