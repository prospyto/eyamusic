'use client';

import React from 'react';
import { Disc3, Heart, Globe, Sparkles, ShieldCheck } from 'lucide-react';
import { Language } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';

interface FooterProps {
  lang: Language;
  onLanguageToggle: () => void;
  onOpenStudio: () => void;
  onScrollTo: (id: string) => void;
}

export function Footer({ lang, onLanguageToggle, onOpenStudio, onScrollTo }: FooterProps) {
  const t = TRANSLATIONS[lang].footer;

  return (
    <footer className="border-t border-stone-900 bg-stone-950 text-stone-400 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-yellow-500/15 border border-amber-500/30 p-8 sm:p-12 mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {lang === 'fr' ? 'Prêt à créer un moment inoubliable ?' : 'Ready to create an unforgettable track?'}
            </h3>
            <p className="text-sm text-stone-300 mt-2 max-w-xl">
              {lang === 'fr' 
                ? 'Générez votre chanson personnalisée en quelques clics avec notre technologie IA musicale.' 
                : 'Generate your bespoke track in a few clicks powered by our music AI.'}
            </p>
          </div>
          <button
            onClick={onOpenStudio}
            className="shrink-0 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 px-8 py-4 text-base font-bold text-stone-950 shadow-xl shadow-orange-500/25 hover:scale-105 transition-all cursor-pointer"
          >
            <Sparkles className="h-5 w-5" />
            <span>{lang === 'fr' ? 'Créer ma chanson maintenant' : 'Create my song now'}</span>
          </button>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 to-orange-500 p-0.5">
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-stone-950">
                  <Disc3 className="h-5 w-5 text-amber-400" />
                </div>
              </div>
              <span className="font-black text-2xl tracking-tight text-white font-sans">
                Pito Song<span className="text-amber-400">.</span>
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              {t.description}
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
              <span>{t.securityNotice}</span>
            </div>
          </div>

          {/* Genres Col */}
          <div>
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-4">
              {lang === 'fr' ? 'Genres Musicaux' : 'Musical Genres'}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => onScrollTo('styles')} className="hover:text-amber-400 transition-colors">Afrobeat Party & Vibe</button></li>
              <li><button onClick={() => onScrollTo('styles')} className="hover:text-amber-400 transition-colors">Amapiano Log Drum Groove</button></li>
              <li><button onClick={() => onScrollTo('styles')} className="hover:text-amber-400 transition-colors">Zouglou Ivoirien Festif</button></li>
              <li><button onClick={() => onScrollTo('styles')} className="hover:text-amber-400 transition-colors">Acoustique Guitare & Piano</button></li>
              <li><button onClick={() => onScrollTo('styles')} className="hover:text-amber-400 transition-colors">Gospel & Soul Bénédiction</button></li>
              <li><button onClick={() => onScrollTo('styles')} className="hover:text-amber-400 transition-colors">R&B Romantique & Slow</button></li>
            </ul>
          </div>

          {/* Occasions Col */}
          <div>
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-4">
              {lang === 'fr' ? 'Occasions Spéciales' : 'Special Occasions'}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => onScrollTo('occasions')} className="hover:text-amber-400 transition-colors">Anniversaire (Birthday)</button></li>
              <li><button onClick={() => onScrollTo('occasions')} className="hover:text-amber-400 transition-colors">Amour, Couple & Romance</button></li>
              <li><button onClick={() => onScrollTo('occasions')} className="hover:text-amber-400 transition-colors">Mariage & Fiançailles</button></li>
              <li><button onClick={() => onScrollTo('occasions')} className="hover:text-amber-400 transition-colors">Hommage & Émotion</button></li>
              <li><button onClick={() => onScrollTo('occasions')} className="hover:text-amber-400 transition-colors">Diplôme, Concours & Victoire</button></li>
              <li><button onClick={() => onScrollTo('occasions')} className="hover:text-amber-400 transition-colors">Fête des Mères & Pères</button></li>
            </ul>
          </div>

          {/* Company & Support */}
          <div>
            <h4 className="font-bold text-sm text-white uppercase tracking-wider mb-4">
              {lang === 'fr' ? 'Navigation & Aide' : 'Navigation & Help'}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => onScrollTo('how-it-works')} className="hover:text-amber-400 transition-colors">Comment ça marche</button></li>
              <li><button onClick={() => onScrollTo('pricing')} className="hover:text-amber-400 transition-colors">Tarifs & Offres</button></li>
              <li><button onClick={() => onScrollTo('faq')} className="hover:text-amber-400 transition-colors">Foire Aux Questions (FAQ)</button></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Mentions légales & CGV</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Politique de confidentialité</a></li>
              <li className="pt-2">
                <button
                  onClick={onLanguageToggle}
                  className="flex items-center gap-1.5 rounded-lg border border-stone-800 bg-stone-900 px-3 py-1.5 text-xs font-semibold text-stone-300 hover:text-white"
                >
                  <Globe className="h-3.5 w-3.5 text-amber-400" />
                  <span>Langue: {lang === 'fr' ? 'Français' : 'English'}</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-16 pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>{t.copyright}</p>
          <p className="flex items-center gap-1">
            <span>Fait avec passion pour la musique et l&apos;émotion</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
          </p>
        </div>

      </div>
    </footer>
  );
}
