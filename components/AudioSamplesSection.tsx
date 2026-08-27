'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  Heart, 
  Music2, 
  Headphones, 
  Sparkles, 
  FileText, 
  ArrowUpRight,
  Disc3,
  X
} from 'lucide-react';
import { Language, MusicGenreId, OccasionId, SampleSong } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';
import { SAMPLE_SONGS } from '@/lib/sampleSongs';

interface AudioSamplesSectionProps {
  lang: Language;
  onPlaySample: (song: SampleSong) => void;
  currentPlayingSong: SampleSong | null;
  isPlaying: boolean;
  onOpenStudioWithGenre: (genre: MusicGenreId) => void;
}

export function AudioSamplesSection({
  lang,
  onPlaySample,
  currentPlayingSong,
  isPlaying,
  onOpenStudioWithGenre
}: AudioSamplesSectionProps) {
  const t = TRANSLATIONS[lang].samples;
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [activeLyricsSong, setActiveLyricsSong] = useState<SampleSong | null>(null);

  const filteredSongs = selectedFilter === 'all'
    ? SAMPLE_SONGS
    : SAMPLE_SONGS.filter(s => s.genre === selectedFilter || s.occasion === selectedFilter);

  return (
    <section id="samples" className="relative bg-stone-950 py-20 sm:py-28 border-t border-stone-900 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/4 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-[140px]" />
        <div className="absolute bottom-10 right-1/4 h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400 mb-4">
            <Headphones className="h-3.5 w-3.5" />
            <span>{t.tag}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-400">
            {t.subtitle}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {[
            { id: 'all', label: lang === 'fr' ? 'Tous les morceaux' : 'All tracks' },
            { id: 'afrobeat', label: 'Afrobeat' },
            { id: 'amapiano', label: 'Amapiano' },
            { id: 'zouglou', label: 'Zouglou Ivoirien' },
            { id: 'acoustic', label: 'Acoustique Doux' },
            { id: 'rnb', label: 'R&B Romantique' },
            { id: 'gospel', label: 'Gospel & Soul' },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                selectedFilter === filter.id
                  ? 'bg-amber-400 text-stone-950 shadow-md shadow-amber-500/20 scale-105'
                  : 'border border-stone-800 bg-stone-900/80 text-stone-400 hover:border-stone-700 hover:text-stone-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Audio Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSongs.map((song) => {
            const isThisPlaying = currentPlayingSong?.id === song.id && isPlaying;
            return (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative rounded-3xl border border-stone-800/80 bg-stone-900/70 p-5 shadow-xl transition-all duration-300 hover:border-amber-500/50 hover:bg-stone-850 hover:shadow-2xl hover:shadow-orange-500/10 flex flex-col justify-between"
              >
                <div>
                  {/* Card Header: Cover & Play */}
                  <div className="relative flex items-center gap-4">
                    <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-2xl overflow-hidden shadow-lg border border-stone-700 group-hover:scale-105 transition-transform">
                      <div className={`absolute inset-0 bg-gradient-to-tr ${song.coverGradient} opacity-90`} />
                      <img 
                        src={song.coverUrl} 
                        alt={song.title} 
                        className="h-full w-full object-cover mix-blend-overlay"
                      />
                      
                      {/* Play Button Overlay */}
                      <button
                        onClick={() => onPlaySample(song)}
                        className="absolute inset-0 m-auto h-11 w-11 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow-lg transition-transform hover:scale-110 cursor-pointer"
                        aria-label={`Play ${song.title}`}
                      >
                        {isThisPlaying ? (
                          <Pause className="h-5 w-5 fill-stone-950" />
                        ) : (
                          <Play className="h-5 w-5 fill-stone-950 ml-0.5" />
                        )}
                      </button>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="rounded-md bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[10px] font-bold text-amber-300 uppercase">
                          {song.genre}
                        </span>
                        <span className="text-[11px] text-stone-400 font-mono">
                          {song.duration}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-white truncate group-hover:text-amber-300 transition-colors">
                        {song.title}
                      </h3>
                      <p className="text-xs text-stone-400 truncate mt-0.5">
                        {lang === 'fr' ? 'Pour' : 'For'}: <span className="font-semibold text-stone-300">{song.recipientName}</span>
                      </p>
                    </div>
                  </div>

                  {/* Lyrics Quote Preview */}
                  <div className="mt-4 rounded-xl bg-stone-950/60 p-3 border border-stone-850">
                    <p className="text-xs text-stone-300 italic line-clamp-2 leading-relaxed">
                      &ldquo;{song.lyricsPreview}&rdquo;
                    </p>
                  </div>

                  {/* Waveform Visualization Bars */}
                  <div className="mt-3 flex items-center justify-between gap-1 h-7 px-3 py-1 rounded-lg bg-stone-950/40">
                    {[12, 22, 10, 26, 16, 14, 24, 18, 12, 22, 14, 20].map((h, idx) => (
                      <motion.div
                        key={idx}
                        animate={{
                          height: isThisPlaying ? [6, h, 8, h * 1.1, 8] : 5,
                          backgroundColor: isThisPlaying ? '#F59E0B' : '#44403C'
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.5 + (idx * 0.04),
                          ease: 'easeInOut'
                        }}
                        className="w-1 rounded-full"
                        style={{ height: `${h}px` }}
                      />
                    ))}
                    <span className="text-[10px] text-stone-500 font-mono ml-2">
                      {song.plays.toLocaleString()} plays
                    </span>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="mt-5 flex items-center justify-between pt-3 border-t border-stone-800/80">
                  <button
                    onClick={() => setActiveLyricsSong(song)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-stone-400 hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>{t.viewLyrics}</span>
                  </button>

                  <button
                    onClick={() => onOpenStudioWithGenre(song.genre)}
                    className="flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    <span>{lang === 'fr' ? 'Créer ce genre' : 'Use style'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Lyrics Drawer Modal */}
      <AnimatePresence>
        {activeLyricsSong && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-3xl border border-stone-800 bg-stone-900 p-6 shadow-2xl max-h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-xl bg-gradient-to-tr ${activeLyricsSong.coverGradient} flex items-center justify-center text-white font-bold`}>
                    <Music2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">{activeLyricsSong.title}</h3>
                    <p className="text-xs text-amber-400 font-medium">Style {activeLyricsSong.genre.toUpperCase()}</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveLyricsSong(null)}
                  className="rounded-full p-2 text-stone-400 hover:bg-stone-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Lyrics Content */}
              <div className="mt-4 flex-1 overflow-y-auto pr-2 space-y-4 text-sm font-sans">
                <div className="whitespace-pre-line text-stone-200 leading-relaxed bg-stone-950/60 p-4 rounded-2xl border border-stone-800">
                  {activeLyricsSong.fullLyrics}
                </div>
              </div>

              {/* Drawer Bottom Actions */}
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-stone-800">
                <button
                  onClick={() => {
                    onPlaySample(activeLyricsSong);
                  }}
                  className="flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-stone-950"
                >
                  <Play className="h-4 w-4 fill-stone-950" />
                  <span>{lang === 'fr' ? 'Écouter l\'extrait' : 'Play audio'}</span>
                </button>

                <button
                  onClick={() => {
                    const genre = activeLyricsSong.genre;
                    setActiveLyricsSong(null);
                    onOpenStudioWithGenre(genre);
                  }}
                  className="flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:underline"
                >
                  <span>{lang === 'fr' ? 'Créer ma chanson avec ce style' : 'Create with this style'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
