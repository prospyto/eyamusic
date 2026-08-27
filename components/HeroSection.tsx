'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Play, 
  Pause, 
  Volume2, 
  Music, 
  Flame, 
  Heart, 
  Crown, 
  GraduationCap, 
  Users, 
  Disc3, 
  ChevronRight, 
  CheckCircle2,
  Radio,
  Star,
  Cake,
  HeartHandshake
} from 'lucide-react';
import { Language, MusicGenreId, SampleSong } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';
import { SAMPLE_SONGS, MUSIC_GENRES } from '@/lib/sampleSongs';

interface HeroSectionProps {
  lang: Language;
  onOpenStudio: (prefilledGenre?: MusicGenreId) => void;
  onPlaySample: (song: SampleSong) => void;
  currentPlayingSong: SampleSong | null;
  isPlaying: boolean;
}

export function HeroSection({
  lang,
  onOpenStudio,
  onPlaySample,
  currentPlayingSong,
  isPlaying
}: HeroSectionProps) {
  const t = TRANSLATIONS[lang].hero;
  const [activeSampleIndex, setActiveSampleIndex] = useState(0);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const texts = lang === 'fr' 
    ? [
        'une chanson unique',
        'un hymne d\'anniversaire',
        'une déclaration d\'amour',
        'un tube Afrobeat & Amapiano',
        'un hommage émouvant',
        'un souvenir inoubliable'
      ]
    : [
        'a unique custom song',
        'a birthday anthem',
        'a romantic love song',
        'an Afrobeat & Amapiano hit',
        'a touching tribute track',
        'an unforgettable memory'
      ];

  // Permutation automatique en boucle à intervalle régulier
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [texts.length]);

  const heroSamples = SAMPLE_SONGS.slice(0, 4);
  const featuredSong = heroSamples[activeSampleIndex];

  // Auto-rotate featured song cards every 6 seconds if not manually playing
  useEffect(() => {
    if (isPlaying) return;
    const interval = setInterval(() => {
      setActiveSampleIndex((prev) => (prev + 1) % heroSamples.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPlaying, heroSamples.length]);

  const isCurrentHeroSongPlaying = currentPlayingSong?.id === featuredSong.id && isPlaying;

  return (
    <section id="hero" className="relative min-h-[85vh] overflow-hidden bg-stone-950 pt-8 pb-16 lg:pt-12 lg:pb-24">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-36 left-1/2 h-[580px] w-[580px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-amber-500/15 via-orange-600/10 to-yellow-400/10 blur-[140px]" />
        <div className="absolute top-1/3 -left-48 h-[380px] w-[380px] rounded-full bg-amber-500/10 blur-[130px]" />
        <div className="absolute bottom-10 -right-48 h-[400px] w-[400px] rounded-full bg-orange-600/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Minimalist Tag */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1 text-xs font-semibold text-amber-300 shadow-sm backdrop-blur-md"
          >
            <Disc3 className="h-3.5 w-3.5 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>{t.badge}</span>
          </motion.div>
        </div>

        {/* Two-Column Grid */}
        <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-6.5xl leading-[1.15]"
            >
              <span>{lang === 'fr' ? 'Offrez' : 'Create & Gift'}</span>{' '}
              <span className="relative inline-flex flex-col items-center justify-center align-baseline my-1 sm:my-0 px-2 py-1 min-h-[1.4em]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentTextIndex}
                    className="inline-flex items-center justify-center flex-wrap"
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    {Array.from(texts[currentTextIndex]).map((char, i, arr) => {
                      const waveHarmonic = Math.sin((i / (arr.length - 1 || 1)) * Math.PI) * 10;
                      return (
                        <motion.span
                          key={i}
                          className="inline-block bg-gradient-to-r from-amber-200 via-orange-300 to-yellow-400 bg-clip-text text-transparent font-black tracking-tight drop-shadow-sm transform-gpu origin-top"
                          style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
                          variants={{
                            hidden: {
                              opacity: 0,
                              y: -42 - waveHarmonic,
                              rotateZ: (i % 2 === 0 ? 12 : -12),
                              scaleY: 1.4,
                              filter: 'blur(4px)'
                            },
                            visible: {
                              opacity: 1,
                              y: [ -42 - waveHarmonic, 18 + waveHarmonic * 0.4, -9, 3, 0 ],
                              rotateZ: [ (i % 2 === 0 ? 12 : -12), (i % 2 === 0 ? -6 : 6), 2, 0 ],
                              scaleY: [ 1.4, 0.82, 1.1, 1 ],
                              filter: ['blur(4px)', 'blur(0px)', 'blur(0px)', 'blur(0px)'],
                              transition: {
                                duration: 0.75,
                                delay: i * 0.028,
                                ease: [0.22, 1.2, 0.36, 1]
                              }
                            },
                            exit: {
                              opacity: 0,
                              y: 30 + waveHarmonic,
                              rotateZ: i % 2 === 0 ? -8 : 8,
                              scaleY: 0.9,
                              filter: 'blur(3px)',
                              transition: {
                                duration: 0.3,
                                delay: i * 0.012,
                                ease: [0.4, 0, 1, 1]
                              }
                            }
                          }}
                        >
                          {char}
                        </motion.span>
                      );
                    })}
                  </motion.span>
                </AnimatePresence>

                {/* Animated rope wave curve under the text */}
                <AnimatePresence mode="wait">
                  <motion.svg
                    key={`rope-${currentTextIndex}`}
                    className="absolute -bottom-1.5 left-0 w-full h-4 text-amber-400/80 pointer-events-none"
                    viewBox="0 0 250 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    initial={{ opacity: 0, scaleX: 0.2, y: -8 }}
                    animate={{ 
                      opacity: [0, 1, 1],
                      scaleX: [0.2, 1.05, 1],
                      y: [-8, 4, -2, 0]
                    }}
                    exit={{ opacity: 0, scaleX: 0.8, y: 6 }}
                    transition={{ duration: 0.7, ease: [0.34, 1.3, 0.64, 1] }}
                  >
                    <motion.path
                      d="M 4 8 Q 65 1, 125 9 T 246 8"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, strokeDashoffset: 50 }}
                      animate={{ pathLength: 1, strokeDashoffset: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  </motion.svg>
                </AnimatePresence>
              </span>
              <br className="hidden sm:inline" />
              <span className="text-stone-100"> {t.titleRest}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-6 max-w-2xl text-base sm:text-lg text-stone-300 leading-relaxed mx-auto lg:mx-0"
            >
              {t.subtitle}
            </motion.p>

            {/* Clean Occasion Badges (NO emojis, pure Lucide icons) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2 text-xs"
            >
              {[
                { label: lang === 'fr' ? 'Anniversaire' : 'Birthday', icon: Cake, genre: 'afrobeat' as MusicGenreId },
                { label: lang === 'fr' ? 'Amour & Couple' : 'Love & Romance', icon: Heart, genre: 'rnb' as MusicGenreId },
                { label: lang === 'fr' ? 'Mariage & Célébration' : 'Wedding Anthem', icon: Crown, genre: 'zouglou' as MusicGenreId },
                { label: lang === 'fr' ? 'Diplôme & Réussite' : 'Graduation', icon: GraduationCap, genre: 'amapiano' as MusicGenreId },
                { label: lang === 'fr' ? 'Hommage & Douceur' : 'Tribute Song', icon: Sparkles, genre: 'acoustic' as MusicGenreId }
              ].map((pill, idx) => {
                const IconComponent = pill.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => onOpenStudio(pill.genre)}
                    className="flex items-center gap-1.5 rounded-full border border-stone-800 bg-stone-900/80 px-3.5 py-1.5 font-medium text-stone-300 hover:border-amber-500/50 hover:bg-stone-800/90 hover:text-amber-300 transition-all cursor-pointer"
                  >
                    <IconComponent className="h-3.5 w-3.5 text-amber-400" />
                    <span>{pill.label}</span>
                  </button>
                );
              })}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                id="hero-cta-create"
                onClick={() => onOpenStudio()}
                className="w-full sm:w-auto group relative flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 px-8 py-4 text-base font-bold text-stone-950 shadow-xl shadow-orange-500/25 transition-all duration-300 hover:scale-105 hover:shadow-orange-500/40 active:scale-98 cursor-pointer"
              >
                <Sparkles className="h-5 w-5 text-stone-950" />
                <span>{t.ctaPrimary}</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => onPlaySample(featuredSong)}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-2xl border border-stone-700/80 bg-stone-900/90 px-6 py-4 text-base font-semibold text-stone-200 hover:border-amber-500/60 hover:bg-stone-850 hover:text-white transition-all cursor-pointer backdrop-blur-sm"
              >
                {isCurrentHeroSongPlaying ? (
                  <>
                    <Pause className="h-5 w-5 text-amber-400 fill-amber-400" />
                    <span>{lang === 'fr' ? 'Pause l\'extrait' : 'Pause Sample'}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 text-amber-400 fill-amber-400" />
                    <span>{t.listenSample}</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Social Proof & Metrics (Clean Lucide stars) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-6 border-t border-stone-850"
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden">
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-stone-950 object-cover" src="https://picsum.photos/seed/user1/100/100" alt="User" />
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-stone-950 object-cover" src="https://picsum.photos/seed/user2/100/100" alt="User" />
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-stone-950 object-cover" src="https://picsum.photos/seed/user3/100/100" alt="User" />
                  <img className="inline-block h-8 w-8 rounded-full ring-2 ring-stone-950 object-cover" src="https://picsum.photos/seed/user4/100/100" alt="User" />
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-stone-300 font-semibold ml-1">4.9/5</span>
                  </div>
                  <p className="text-xs text-stone-400">{t.counterLabel}</p>
                </div>
              </div>

              <div className="h-8 w-px bg-stone-800 hidden sm:block" />

              <div className="flex items-center gap-2 text-xs text-stone-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>{lang === 'fr' ? '185 000+ morceaux créés' : '185,000+ tracks created'}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hero Interactive Musical Card & Vinyl Experience */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative w-full max-w-md"
            >
              {/* Outer Card glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-500 via-orange-600 to-yellow-400 opacity-20 blur-xl transition-all" />

              {/* Main Interactive Music Card */}
              <div className="relative rounded-3xl border border-stone-800 bg-stone-900/90 p-6 shadow-2xl backdrop-blur-xl">
                
                {/* Header of the Card */}
                <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      {t.cardSampleTitle}
                    </span>
                  </div>
                  <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-xs font-bold text-amber-300">
                    {featuredSong.genre.toUpperCase()} • {featuredSong.bpm} BPM
                  </span>
                </div>

                {/* Animated Vinyl + Cover Art presentation */}
                <div className="mt-6 flex items-center justify-center">
                  <div className="relative flex items-center">
                    
                    {/* Spinning Vinyl record peaking out */}
                    <motion.div
                      animate={{
                        rotate: isCurrentHeroSongPlaying ? 360 : 0,
                        x: isCurrentHeroSongPlaying ? 40 : 15
                      }}
                      transition={{
                        rotate: { repeat: Infinity, duration: 4, ease: 'linear' },
                        x: { duration: 0.4 }
                      }}
                      className="absolute -right-2 h-36 w-36 sm:h-44 sm:w-44 rounded-full bg-stone-950 border-4 border-stone-800 shadow-2xl flex items-center justify-center"
                    >
                      {/* Vinyl grooves */}
                      <div className="h-28 w-28 sm:h-36 sm:w-36 rounded-full border border-stone-800/80 flex items-center justify-center">
                        <div className="h-20 w-20 sm:h-28 sm:w-28 rounded-full border border-stone-700/60 flex items-center justify-center">
                          <div className={`h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-gradient-to-tr ${featuredSong.coverGradient} flex items-center justify-center shadow-inner`}>
                            <div className="h-3.5 w-3.5 rounded-full bg-stone-950 border-2 border-stone-800" />
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Album Cover Art Card */}
                    <div className="relative z-10 h-44 w-44 sm:h-52 sm:w-52 rounded-2xl overflow-hidden shadow-2xl border-2 border-stone-700 group">
                      <div className={`absolute inset-0 bg-gradient-to-tr ${featuredSong.coverGradient} opacity-90`} />
                      <img 
                        src={featuredSong.coverUrl} 
                        alt={featuredSong.title}
                        className="h-full w-full object-cover mix-blend-overlay"
                      />
                      
                      {/* Overlay text on cover */}
                      <div className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent">
                        <span className="self-end rounded-md bg-stone-950/60 px-2 py-0.5 text-[10px] font-bold text-amber-300 uppercase tracking-widest backdrop-blur-md">
                          Pito Song AI
                        </span>
                        <div>
                          <p className="text-[11px] font-medium text-stone-300">Pour / For</p>
                          <p className="text-lg font-black text-white leading-tight drop-shadow-md">
                            {featuredSong.recipientName}
                          </p>
                        </div>
                      </div>

                      {/* Floating Play Button on Cover */}
                      <button
                        onClick={() => onPlaySample(featuredSong)}
                        className="absolute inset-0 m-auto h-14 w-14 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 hover:bg-amber-300 cursor-pointer"
                        aria-label="Play song preview"
                      >
                        {isCurrentHeroSongPlaying ? (
                          <Pause className="h-6 w-6 fill-stone-950" />
                        ) : (
                          <Play className="h-6 w-6 fill-stone-950 ml-1" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Track Info & Dynamic Waveform */}
                <div className="mt-6 text-center">
                  <h3 className="font-bold text-lg text-white">
                    {featuredSong.title}
                  </h3>
                  <p className="text-xs text-stone-400 mt-1 line-clamp-1 italic px-2">
                    &ldquo;{featuredSong.lyricsPreview}&rdquo;
                  </p>

                  {/* Animated Waveform Equalizer Bars */}
                  <div className="mt-4 flex items-center justify-center gap-1.5 h-10 px-4 py-2 rounded-xl bg-stone-950/60 border border-stone-800/80">
                    {[16, 28, 12, 34, 22, 18, 30, 24, 14, 32, 20, 26, 16, 30, 22].map((height, i) => (
                      <motion.div
                        key={i}
                        animate={{
                          height: isCurrentHeroSongPlaying ? [8, height, 10, height * 1.1, 12] : 6,
                          backgroundColor: isCurrentHeroSongPlaying ? '#F59E0B' : '#57534E'
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 0.6 + (i * 0.05),
                          ease: 'easeInOut'
                        }}
                        className="w-1.5 rounded-full"
                        style={{ height: `${height}px` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Switch Sample Selector Dots */}
                <div className="mt-5 flex items-center justify-between pt-3 border-t border-stone-800/80">
                  <div className="flex items-center gap-1.5">
                    {heroSamples.map((sample, idx) => (
                      <button
                        key={sample.id}
                        onClick={() => {
                          setActiveSampleIndex(idx);
                          if (isPlaying) onPlaySample(sample);
                        }}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          activeSampleIndex === idx ? 'w-6 bg-amber-400' : 'w-2 bg-stone-700 hover:bg-stone-500'
                        }`}
                        title={sample.title}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => onOpenStudio(featuredSong.genre)}
                    className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>{lang === 'fr' ? 'Créer ce style (100 F)' : 'Use this style (100 F)'}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
