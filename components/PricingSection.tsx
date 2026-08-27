'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, ShieldCheck, Zap, CreditCard, ArrowRight } from 'lucide-react';
import { Language } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';

interface PricingSectionProps {
  lang: Language;
  onOpenStudio: () => void;
}

export function PricingSection({ lang, onOpenStudio }: PricingSectionProps) {
  const t = TRANSLATIONS[lang].pricing;

  const plans = [
    {
      name: t.plan1Name,
      price: t.plan1Price,
      sub: t.plan1Sub,
      desc: t.plan1Desc,
      popular: false,
      features: [
        t.feature1,
        t.feature2,
        t.feature3,
        t.feature4,
        t.feature5,
        t.feature6,
      ]
    },
    {
      name: t.plan2Name,
      price: t.plan2Price,
      sub: t.plan2Sub,
      desc: t.plan2Desc,
      popular: true,
      badge: t.plan2Badge,
      features: [
        t.feature1,
        '2 chansons complètes dans 2 styles différents',
        t.feature2,
        t.feature3,
        'Pochettes personnalisées Haute Résolution',
        t.feature5,
        t.feature6,
        'Support prioritaire & retouches offertes'
      ]
    },
    {
      name: t.plan3Name,
      price: t.plan3Price,
      sub: t.plan3Sub,
      desc: t.plan3Desc,
      popular: false,
      features: [
        'Chanson Hit + Version Karaoké Instrumentale',
        t.feature1,
        'Export vidéo avec paroles défilantes (Karaoké)',
        'Mastering Audio Studio Ultra HD',
        'Pochette vinyle imprimable haute définition',
        'Retouches illimitées jusqu\'à satisfaction 100%'
      ]
    }
  ];

  return (
    <section id="pricing" className="relative bg-stone-950 py-20 sm:py-28 border-t border-stone-900 overflow-hidden">
      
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

        {/* Pricing Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'border-2 border-amber-500 bg-stone-900 shadow-2xl shadow-orange-500/20 md:-translate-y-3'
                  : 'border border-stone-800 bg-stone-900/60 shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-1 text-xs font-black uppercase tracking-wider text-stone-950 shadow-md">
                  {plan.badge}
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-2 text-xs text-stone-400 min-h-[36px]">{plan.desc}</p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-xs text-amber-400 font-semibold">{plan.sub}</span>
                </div>

                <div className="mt-8 space-y-3 border-t border-stone-800 pt-6">
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3 text-xs text-stone-300">
                      <Check className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4">
                <button
                  onClick={onOpenStudio}
                  className={`w-full flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold transition-all cursor-pointer ${
                    plan.popular
                      ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-stone-950 shadow-lg shadow-orange-500/25 hover:scale-105'
                      : 'border border-stone-700 bg-stone-850 text-white hover:border-amber-500/50 hover:bg-stone-800'
                  }`}
                >
                  <span>{t.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Payment Methods & Security Trust Bar */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-6 p-6 rounded-2xl bg-stone-900/40 border border-stone-800/80 text-xs text-stone-400">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold">
            <ShieldCheck className="h-5 w-5" />
            <span>Paiement 100% Sécurisé & Chiffré</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 rounded bg-stone-800 px-2 py-1 text-[11px] font-bold text-stone-300">
              <CreditCard className="h-3 w-3 text-stone-400" />
              <span>Carte Bancaire</span>
            </span>
            <span className="rounded bg-orange-600/30 text-orange-300 px-2 py-1 text-[11px] font-bold border border-orange-500/40">Orange Money</span>
            <span className="rounded bg-yellow-600/30 text-yellow-300 px-2 py-1 text-[11px] font-bold border border-yellow-500/40">MTN MoMo</span>
            <span className="rounded bg-blue-600/30 text-blue-300 px-2 py-1 text-[11px] font-bold border border-blue-500/40">Wave</span>
            <span className="rounded bg-blue-500/20 text-sky-300 px-2 py-1 text-[11px] font-bold">PayPal</span>
          </div>
        </div>

      </div>
    </section>
  );
}
