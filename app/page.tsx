'use client';

import React, { useState, useEffect } from 'react';
import { Language, MusicGenreId, OccasionId, SampleSong, PublishedSong } from '@/types/izimelo';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { CommunityPlaylistSection } from '@/components/CommunityPlaylistSection';
import { AudioSamplesSection } from '@/components/AudioSamplesSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { StylesSection } from '@/components/StylesSection';
import { OccasionsSection } from '@/components/OccasionsSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { PricingSection } from '@/components/PricingSection';
import { FAQSection } from '@/components/FAQSection';
import { Footer } from '@/components/Footer';
import { CreationStudio } from '@/components/CreationStudio';
import { FloatingPlayer } from '@/components/FloatingPlayer';
import { UserAccountModal } from '@/components/UserAccountModal';
import { audioEngine } from '@/lib/audioEngine';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Music, ArrowUpRight } from 'lucide-react';

export default function Home() {
  const [lang, setLang] = useState<Language>('fr');
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [selectedLyricsSong, setSelectedLyricsSong] = useState<PublishedSong | null>(null);

  const [studioGenre, setStudioGenre] = useState<MusicGenreId>('afrobeat');
  const [studioOccasion, setStudioOccasion] = useState<OccasionId>('birthday');

  // Audio Player State (compatible with both SampleSong and PublishedSong)
  const [currentPlayingSong, setCurrentPlayingSong] = useState<SampleSong | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Subscribe to Audio Engine changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const unsub = audioEngine.subscribe((_time, playing) => {
      setIsPlaying(playing);
    });
    return () => unsub();
  }, []);

  const handleLanguageToggle = () => {
    setLang((prev) => (prev === 'fr' ? 'en' : 'fr'));
  };

  const handleOpenStudio = (genre?: MusicGenreId, occasion?: OccasionId) => {
    if (genre) setStudioGenre(genre);
    if (occasion) setStudioOccasion(occasion);
    setIsStudioOpen(true);
  };

  const handlePlaySample = (song: SampleSong) => {
    if (currentPlayingSong?.id === song.id && isPlaying) {
      audioEngine.pause();
    } else {
      setCurrentPlayingSong(song);
      audioEngine.play(song.genre, song.bpm, song.fullLyrics);
    }
  };

  const handlePlayPublishedSong = (song: PublishedSong) => {
    const sampleEquivalent: SampleSong = {
      id: song.id,
      title: song.title,
      genre: song.genre,
      bpm: song.bpm,
      occasion: song.occasion,
      recipientName: song.recipientName,
      lyricsPreview: song.lyricsPreview,
      fullLyrics: song.fullLyrics,
      duration: song.duration,
      durationSeconds: song.durationSeconds || 180,
      coverUrl: song.coverUrl,
      coverGradient: song.coverGradient,
      themeColor: '#F59E0B',
      plays: song.plays,
      likes: song.likes,
      sections: [],
      audioStyleConfig: {
        genre: song.genre,
        bpm: song.bpm,
        keyNote: 'C'
      }
    };

    if (currentPlayingSong?.id === song.id && isPlaying) {
      audioEngine.pause();
    } else {
      setCurrentPlayingSong(sampleEquivalent);
      audioEngine.play(song.genre, song.bpm, song.fullLyrics);
    }
  };

  const handleToggleFloatingPlay = () => {
    if (!currentPlayingSong) return;
    if (isPlaying) {
      audioEngine.pause();
    } else {
      audioEngine.play(currentPlayingSong.genre, currentPlayingSong.bpm, currentPlayingSong.fullLyrics);
    }
  };

  const handleScrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 selection:bg-amber-500 selection:text-stone-950 font-sans antialiased">
      
      {/* Navigation Bar */}
      <Navbar
        lang={lang}
        onLanguageToggle={handleLanguageToggle}
        onOpenStudio={() => handleOpenStudio()}
        onOpenAccount={() => setIsAccountOpen(true)}
        onScrollTo={handleScrollTo}
      />

      {/* Hero Section */}
      <HeroSection
        lang={lang}
        onOpenStudio={(genre) => handleOpenStudio(genre)}
        onPlaySample={handlePlaySample}
        currentPlayingSong={currentPlayingSong}
        isPlaying={isPlaying}
      />

      {/* Community Playlist & Shared Songs Stream */}
      <CommunityPlaylistSection
        lang={lang}
        onPlaySong={handlePlayPublishedSong}
        currentPlayingSongId={currentPlayingSong?.id || null}
        isPlaying={isPlaying}
        onOpenStudio={(genre) => handleOpenStudio(genre)}
        onViewLyricsModal={(song) => setSelectedLyricsSong(song)}
      />

      {/* Audio Samples & Real Songs Catalog */}
      <AudioSamplesSection
        lang={lang}
        onPlaySample={handlePlaySample}
        currentPlayingSong={currentPlayingSong}
        isPlaying={isPlaying}
        onOpenStudioWithGenre={(genre) => handleOpenStudio(genre)}
      />

      {/* How it Works 3 Steps */}
      <HowItWorksSection
        lang={lang}
        onOpenStudio={() => handleOpenStudio()}
      />

      {/* Musical Styles Showcase with Beat Previews */}
      <StylesSection
        lang={lang}
        onSelectGenre={(genre) => handleOpenStudio(genre)}
      />

      {/* Celebratory Occasions Grid */}
      <OccasionsSection
        lang={lang}
        onSelectOccasion={(occId) => handleOpenStudio(undefined, occId)}
      />

      {/* Customer Testimonials & Reviews */}
      <TestimonialsSection
        lang={lang}
      />

      {/* Pricing Packages (Solo 100 F, Pack 200 F, VIP 300 F) */}
      <PricingSection
        lang={lang}
        onOpenStudio={() => handleOpenStudio()}
      />

      {/* FAQ */}
      <FAQSection
        lang={lang}
      />

      {/* Footer */}
      <Footer
        lang={lang}
        onLanguageToggle={handleLanguageToggle}
        onOpenStudio={() => handleOpenStudio()}
        onScrollTo={handleScrollTo}
      />

      {/* Interactive Song Creation Studio Modal */}
      <CreationStudio
        lang={lang}
        isOpen={isStudioOpen}
        onClose={() => setIsStudioOpen(false)}
        initialGenre={studioGenre}
        initialOccasion={studioOccasion}
      />

      {/* User Account & Library Modal */}
      <UserAccountModal
        lang={lang}
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        onOpenStudio={() => {
          setIsAccountOpen(false);
          setIsStudioOpen(true);
        }}
        onPlaySong={handlePlayPublishedSong}
      />

      {/* Full Lyrics Modal for Community Songs */}
      <AnimatePresence>
        {selectedLyricsSong && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg rounded-3xl border border-stone-800 bg-stone-900 p-6 shadow-2xl max-h-[85vh] flex flex-col"
            >
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className={`h-11 w-11 rounded-xl bg-gradient-to-tr ${selectedLyricsSong.coverGradient} flex items-center justify-center text-white font-bold`}>
                    <Music className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">{selectedLyricsSong.title}</h3>
                    <p className="text-xs text-amber-400 font-medium">Pour {selectedLyricsSong.recipientName} • Style {selectedLyricsSong.genre.toUpperCase()}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedLyricsSong(null)}
                  className="rounded-full p-2 text-stone-400 hover:bg-stone-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Scrollable Lyrics Content */}
              <div className="mt-4 flex-1 overflow-y-auto pr-2 space-y-4 text-sm font-sans">
                <div className="whitespace-pre-line text-stone-200 leading-relaxed bg-stone-950/60 p-4 rounded-2xl border border-stone-800">
                  {selectedLyricsSong.fullLyrics}
                </div>
              </div>

              {/* Drawer Bottom Actions */}
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-stone-800">
                <button
                  onClick={() => {
                    handlePlayPublishedSong(selectedLyricsSong);
                  }}
                  className="flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-amber-300 transition-colors"
                >
                  <Play className="h-4 w-4 fill-stone-950" />
                  <span>{lang === 'fr' ? 'Écouter le morceau' : 'Play song'}</span>
                </button>

                <button
                  onClick={() => {
                    const genre = selectedLyricsSong.genre;
                    setSelectedLyricsSong(null);
                    handleOpenStudio(genre);
                  }}
                  className="flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:underline"
                >
                  <span>{lang === 'fr' ? 'Créer dans ce style (100 F)' : 'Create in this style (100 F)'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Bottom Sticky Player Bar */}
      <FloatingPlayer
        currentSong={currentPlayingSong}
        isPlaying={isPlaying}
        onTogglePlay={handleToggleFloatingPlay}
        onClose={() => {
          audioEngine.stop();
          setCurrentPlayingSong(null);
        }}
        onOpenStudio={() => handleOpenStudio(currentPlayingSong?.genre)}
        lang={lang}
      />

    </div>
  );
}
