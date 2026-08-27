'use client';

import React, { useState } from 'react';
import { Sparkles, Music2, Menu, X, Globe, Star, Play, Disc3, User } from 'lucide-react';
import { Language } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';

interface NavbarProps {
  lang: Language;
  onLanguageToggle: () => void;
  onOpenStudio: () => void;
  onOpenAccount: () => void;
  onScrollTo: (sectionId: string) => void;
}

export function Navbar({ lang, onLanguageToggle, onOpenStudio, onOpenAccount, onScrollTo }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  const handleNavClick = (id: string) => {
    onScrollTo(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-amber-500/20 bg-stone-950/85 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo: Pito Song */}
        <div 
          onClick={() => handleNavClick('hero')} 
          className="flex cursor-pointer items-center gap-3 group"
          id="nav-logo"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-yellow-400 p-0.5 shadow-lg shadow-orange-500/25 transition-transform group-hover:scale-105">
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-stone-950">
              <Disc3 className="h-6 w-6 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div className="absolute -top-1 -right-1 h-3.5 w-3.5 rounded-full bg-amber-400 animate-ping opacity-75" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black text-2xl tracking-tight text-stone-100 font-sans">
                Pito Song<span className="text-amber-400">.</span>
              </span>
              <span className="rounded-md bg-amber-500/15 border border-amber-500/30 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                100 F
              </span>
            </div>
            <p className="text-[11px] text-stone-400 hidden sm:block">
              {lang === 'fr' ? 'Studio & Playlist IA' : 'Custom AI Music Platform'}
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-300">
          <button 
            onClick={() => handleNavClick('playlist')}
            className="hover:text-amber-400 transition-colors flex items-center gap-1.5 py-2 cursor-pointer font-semibold text-amber-300/90"
          >
            <Disc3 className="h-3.5 w-3.5 text-amber-400" />
            {t.playlist}
          </button>
          <button 
            onClick={() => handleNavClick('samples')}
            className="hover:text-amber-400 transition-colors flex items-center gap-1.5 py-2 cursor-pointer"
          >
            <Play className="h-3 w-3 text-amber-400 fill-amber-400" />
            {t.samples}
          </button>
          <button 
            onClick={() => handleNavClick('how-it-works')}
            className="hover:text-amber-400 transition-colors py-2 cursor-pointer"
          >
            {t.howItWorks}
          </button>
          <button 
            onClick={() => handleNavClick('styles')}
            className="hover:text-amber-400 transition-colors py-2 cursor-pointer"
          >
            {t.styles}
          </button>
          <button 
            onClick={() => handleNavClick('pricing')}
            className="hover:text-amber-400 transition-colors py-2 cursor-pointer"
          >
            {t.pricing}
          </button>
          <button 
            onClick={() => handleNavClick('faq')}
            className="hover:text-amber-400 transition-colors py-2 cursor-pointer"
          >
            {t.faq}
          </button>
        </nav>

        {/* Right CTA and Actions */}
        <div className="flex items-center gap-2.5">
          
          {/* User Account Trigger Button */}
          <button
            onClick={onOpenAccount}
            className="flex items-center gap-1.5 rounded-full border border-stone-800 bg-stone-900 px-3 py-1.5 text-xs font-semibold text-stone-300 hover:border-amber-500/50 hover:text-amber-300 transition-all cursor-pointer"
            title="Mon Compte"
          >
            <User className="h-3.5 w-3.5 text-amber-400" />
            <span className="hidden sm:inline">{t.myAccount}</span>
          </button>

          {/* Language Switcher Toggle */}
          <button
            id="btn-lang-toggle"
            onClick={onLanguageToggle}
            className="flex items-center gap-1 rounded-full border border-stone-800 bg-stone-900 px-2.5 py-1.5 text-xs font-semibold text-stone-300 hover:border-amber-500/50 hover:text-amber-300 transition-all cursor-pointer"
            title={lang === 'fr' ? 'Switch to English' : 'Passer en Français'}
          >
            <Globe className="h-3.5 w-3.5 text-amber-400" />
            <span className="uppercase">{lang}</span>
          </button>

          {/* Create Button */}
          <button
            id="nav-cta-create"
            onClick={onOpenStudio}
            className="relative group overflow-hidden rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-stone-950 shadow-md shadow-orange-500/20 transition-all duration-300 hover:scale-105 hover:shadow-orange-500/40 active:scale-95 cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4" />
              <span>{t.createSong}</span>
            </span>
            <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-stone-800 bg-stone-900 text-stone-300 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-amber-500/20 bg-stone-950/95 backdrop-blur-xl px-4 py-5 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2.5">
            <button 
              onClick={() => handleNavClick('playlist')}
              className="flex items-center justify-between rounded-xl bg-amber-500/10 border border-amber-500/30 p-3 text-left font-bold text-amber-300"
            >
              <span className="flex items-center gap-2.5">
                <Disc3 className="h-4 w-4 text-amber-400" />
                {t.playlist}
              </span>
              <span className="text-xs text-amber-300 font-bold">Nouveau</span>
            </button>
            <button 
              onClick={() => handleNavClick('samples')}
              className="flex items-center justify-between rounded-xl bg-stone-900/60 p-3 text-left font-medium text-stone-200 hover:bg-amber-500/10 hover:text-amber-400"
            >
              <span className="flex items-center gap-2.5">
                <Play className="h-4 w-4 text-amber-400 fill-amber-400" />
                {t.samples}
              </span>
            </button>
            <button 
              onClick={() => handleNavClick('how-it-works')}
              className="rounded-xl bg-stone-900/60 p-3 text-left font-medium text-stone-200 hover:bg-amber-500/10 hover:text-amber-400"
            >
              {t.howItWorks}
            </button>
            <button 
              onClick={() => handleNavClick('styles')}
              className="rounded-xl bg-stone-900/60 p-3 text-left font-medium text-stone-200 hover:bg-amber-500/10 hover:text-amber-400"
            >
              {t.styles}
            </button>
            <button 
              onClick={() => handleNavClick('pricing')}
              className="rounded-xl bg-stone-900/60 p-3 text-left font-medium text-stone-200 hover:bg-amber-500/10 hover:text-amber-400"
            >
              {t.pricing}
            </button>
            <button 
              onClick={() => handleNavClick('faq')}
              className="rounded-xl bg-stone-900/60 p-3 text-left font-medium text-stone-200 hover:bg-amber-500/10 hover:text-amber-400"
            >
              {t.faq}
            </button>
            
            <div className="pt-2 border-t border-stone-800 flex items-center justify-between">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount();
                }}
                className="flex items-center gap-2 text-xs font-bold text-amber-400 p-2"
              >
                <User className="h-4 w-4" />
                <span>{t.myAccount}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
