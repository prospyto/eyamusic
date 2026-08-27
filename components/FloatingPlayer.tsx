'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, X, Music2, Sparkles, Disc3 } from 'lucide-react';
import { SampleSong, Language } from '@/types/izimelo';

interface FloatingPlayerProps {
  currentSong: SampleSong | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onClose: () => void;
  onOpenStudio: () => void;
  lang: Language;
}

export function FloatingPlayer({
  currentSong,
  isPlaying,
  onTogglePlay,
  onClose,
  onOpenStudio,
  lang
}: FloatingPlayerProps) {
  if (!currentSong) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-4xl rounded-2xl border border-amber-500/40 bg-stone-950/95 p-3 shadow-2xl backdrop-blur-xl sm:p-4"
      >
        <div className="flex items-center justify-between gap-4">
          
          {/* Left: Song Art & Info */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative h-12 w-12 shrink-0 rounded-xl overflow-hidden shadow-md border border-stone-700">
              <div className={`absolute inset-0 bg-gradient-to-tr ${currentSong.coverGradient} opacity-90`} />
              <img
                src={currentSong.coverUrl}
                alt={currentSong.title}
                className="h-full w-full object-cover mix-blend-overlay"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Disc3 className={`h-6 w-6 text-white ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="rounded bg-amber-500/20 px-1.5 py-0.2 text-[9px] font-bold uppercase text-amber-300">
                  {currentSong.genre}
                </span>
                <span className="text-[10px] text-stone-400 font-mono">
                  {currentSong.bpm} BPM
                </span>
              </div>
              <p className="truncate font-bold text-sm text-white">
                {currentSong.title}
              </p>
              <p className="truncate text-xs text-stone-400">
                {lang === 'fr' ? 'Dédié à' : 'For'} {currentSong.recipientName}
              </p>
            </div>
          </div>

          {/* Center: Waveform equalizers */}
          <div className="hidden md:flex items-center gap-1 h-6 px-3 rounded-lg bg-stone-900/60">
            {[10, 18, 8, 22, 14, 12, 20, 16, 10, 20, 12, 18].map((h, i) => (
              <motion.div
                key={i}
                animate={{
                  height: isPlaying ? [4, h, 6, h * 1.1, 6] : 4,
                  backgroundColor: isPlaying ? '#F59E0B' : '#57534E'
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.5 + (i * 0.04),
                  ease: 'easeInOut'
                }}
                className="w-1 rounded-full"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>

          {/* Right: Controls & Studio CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={onTogglePlay}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-stone-950 shadow-md hover:bg-amber-300 transition-transform hover:scale-105 cursor-pointer"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="h-5 w-5 fill-stone-950" /> : <Play className="h-5 w-5 fill-stone-950 ml-0.5" />}
            </button>

            <button
              onClick={onOpenStudio}
              className="hidden sm:flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-stone-950 shadow-md hover:scale-105 transition-all cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{lang === 'fr' ? 'Créer ma chanson' : 'Create song'}</span>
            </button>

            <button
              onClick={onClose}
              className="rounded-full p-1.5 text-stone-400 hover:bg-stone-850 hover:text-white transition-colors"
              aria-label="Close audio player"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
