'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Music4,
  Sparkles
} from 'lucide-react';
import { Language, MusicGenreId } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';
import { MUSIC_GENRES } from '@/lib/sampleSongs';
import { audioEngine } from '@/lib/audioEngine';
import { ImageWheel } from '@/components/ImageWheel';

interface StylesSectionProps {
  lang: Language;
  onSelectGenre: (genre: MusicGenreId) => void;
}

export function StylesSection({ lang, onSelectGenre }: StylesSectionProps) {
  const t = TRANSLATIONS[lang].styles;
  const [playingGenre, setPlayingGenre] = useState<MusicGenreId | null>(null);

  const handleToggleGenreBeat = (genreId: MusicGenreId, bpm: number) => {
    if (playingGenre === genreId) {
      audioEngine.pause();
      setPlayingGenre(null);
    } else {
      setPlayingGenre(genreId);
      audioEngine.play(genreId, bpm);
    }
  };

  return (
    <section id="styles" className="relative bg-stone-950 py-20 sm:py-28 border-t border-stone-900 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400 mb-4">
            <Music4 className="h-3.5 w-3.5" />
            <span>{t.tag}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-400">
            {t.subtitle}
          </p>
        </div>

        {/* 3D Rotating ImageWheel for Musical Universes */}
        <ImageWheel
          genres={MUSIC_GENRES}
          lang={lang}
          onSelectGenre={onSelectGenre}
          playingGenre={playingGenre}
          onTogglePlayGenre={handleToggleGenreBeat}
        />

      </div>
    </section>
  );
}

