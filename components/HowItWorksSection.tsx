'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, PenTool, Music2, Share2, ArrowRight } from 'lucide-react';
import { Language } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';

interface HowItWorksSectionProps {
  lang: Language;
  onOpenStudio: () => void;
}

export function HowItWorksSection({ lang, onOpenStudio }: HowItWorksSectionProps) {
  const t = TRANSLATIONS[lang].howItWorks;

  const steps = [
    {
      number: '01',
      icon: PenTool,
      title: t.step1,
      text: t.step1Text,
      gradient: 'from-amber-500 to-orange-500',
    },
    {
      number: '02',
      icon: Music2,
      title: t.step2,
      text: t.step2Text,
      gradient: 'from-orange-500 to-rose-500',
    },
    {
      number: '03',
      icon: Share2,
      title: t.step3,
      text: t.step3Text,
      gradient: 'from-yellow-400 to-amber-500',
    },
  ];

  return (
    <section id="how-it-works" className="relative bg-stone-950 py-20 sm:py-28 border-t border-stone-900 overflow-hidden">
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400 mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.tag}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-400">
            {t.subtitle}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {/* Connector Line on Desktop */}
          <div className="hidden md:block absolute top-1/2 left-16 right-16 h-0.5 bg-gradient-to-r from-amber-500/20 via-orange-500/40 to-yellow-500/20 -translate-y-12 z-0" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="relative z-10 rounded-3xl border border-stone-800 bg-stone-900/80 p-8 shadow-xl backdrop-blur-sm flex flex-col justify-between"
              >
                <div>
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr ${step.gradient} text-stone-950 font-black shadow-lg shadow-orange-500/20`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="font-mono text-3xl font-black text-stone-800">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-bold text-xl text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm text-stone-400 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <button
            onClick={onOpenStudio}
            className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 px-8 py-4 text-base font-bold text-stone-950 shadow-xl shadow-orange-500/20 hover:scale-105 transition-all cursor-pointer"
          >
            <Sparkles className="h-5 w-5" />
            <span>{lang === 'fr' ? 'Démarrer ma chanson en 2 minutes' : 'Start my custom song in 2 minutes'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
