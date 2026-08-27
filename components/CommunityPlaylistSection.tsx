'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  Heart, 
  Download, 
  Share2, 
  Search, 
  Sparkles, 
  Flame, 
  Clock, 
  Music2, 
  Disc3, 
  User, 
  Check, 
  Filter, 
  ArrowUpRight,
  Volume2
} from 'lucide-react';
import { Language, MusicGenreId, PublishedSong } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';
import { StorageService } from '@/lib/storageService';
import { audioEngine } from '@/lib/audioEngine';
import { MUSIC_GENRES } from '@/lib/sampleSongs';

interface CommunityPlaylistSectionProps {
  lang: Language;
  onPlaySong: (song: PublishedSong) => void;
  currentPlayingSongId: string | null;
  isPlaying: boolean;
  onOpenStudio: (genre?: MusicGenreId) => void;
  onViewLyricsModal: (song: PublishedSong) => void;
}

export function CommunityPlaylistSection({
  lang,
  onPlaySong,
  currentPlayingSongId,
  isPlaying,
  onOpenStudio,
  onViewLyricsModal
}: CommunityPlaylistSectionProps) {
  const t = TRANSLATIONS[lang].playlist;
  
  const [songs, setSongs] = useState<PublishedSong[]>(() => StorageService.getCommunitySongs());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'trending' | 'latest' | 'favorites'>('trending');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadSuccessId, setDownloadSuccessId] = useState<string | null>(null);

  const refreshSongs = () => {
    setSongs(StorageService.getCommunitySongs());
  };

  useEffect(() => {
    // Listen to custom window storage event for real-time sync when a song is published
    const handleStorageUpdate = () => {
      refreshSongs();
    };
    window.addEventListener('storage', handleStorageUpdate);
    window.addEventListener('pito-storage-update', handleStorageUpdate);
    return () => {
      window.removeEventListener('storage', handleStorageUpdate);
      window.removeEventListener('pito-storage-update', handleStorageUpdate);
    };
  }, []);

  // Handle Like click
  const handleLike = (songId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const result = StorageService.toggleLike(songId);
    setSongs(prev => prev.map(s => s.id === songId ? { ...s, likes: result.likes, userLiked: result.isLiked } : s));
  };

  // Handle Download click
  const handleDownload = (song: PublishedSong, e: React.MouseEvent) => {
    e.stopPropagation();
    StorageService.downloadLyricsFile(song);
    StorageService.downloadAudioFile(song);
    StorageService.incrementDownload(song.id);
    setDownloadSuccessId(song.id);
    setTimeout(() => setDownloadSuccessId(null), 2500);
    refreshSongs();
  };

  // Handle Share link
  const handleShare = (song: PublishedSong, e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/#playlist?song=${song.id}`);
      setCopiedId(song.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  // Filtered & Sorted songs
  const filteredSongs = useMemo(() => {
    return songs.filter(song => {
      const matchesSearch = 
        song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.recipientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.creatorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.genre.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesGenre = selectedGenre === 'all' || song.genre === selectedGenre;
      const matchesFavorite = activeTab !== 'favorites' || song.userLiked;

      return matchesSearch && matchesGenre && matchesFavorite;
    }).sort((a, b) => {
      if (activeTab === 'trending') return b.plays - a.plays;
      if (activeTab === 'latest') return (b.isPublished ? 1 : 0) - (a.isPublished ? 1 : 0);
      return b.likes - a.likes;
    });
  }, [songs, searchQuery, selectedGenre, activeTab]);

  return (
    <section id="playlist" className="relative bg-stone-950 py-20 sm:py-28 border-t border-stone-900 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -right-40 h-96 w-96 rounded-full bg-amber-500/10 blur-[130px]" />
        <div className="absolute bottom-1/4 -left-40 h-96 w-96 rounded-full bg-orange-600/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-300">
              <Disc3 className="h-3.5 w-3.5 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
              <span>{t.tag}</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base text-stone-400">
              {t.subtitle}
            </p>
          </div>

          {/* Quick Publish CTA button */}
          <button
            onClick={() => onOpenStudio()}
            className="self-start lg:self-auto group flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 px-6 py-3.5 text-sm font-bold text-stone-950 shadow-lg shadow-orange-500/20 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>{t.publishCTA}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Search Bar & Tabs Row */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-b border-stone-850 pb-6">
          
          {/* Tabs: Trending / Latest / Favorites */}
          <div className="flex w-full md:w-auto items-center gap-1.5 rounded-2xl bg-stone-900/80 p-1.5 border border-stone-800">
            <button
              onClick={() => setActiveTab('trending')}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'trending'
                  ? 'bg-amber-500 text-stone-950 shadow-md'
                  : 'text-stone-400 hover:text-white hover:bg-stone-800/60'
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              <span>{t.tabTrending}</span>
            </button>
            <button
              onClick={() => setActiveTab('latest')}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'latest'
                  ? 'bg-amber-500 text-stone-950 shadow-md'
                  : 'text-stone-400 hover:text-white hover:bg-stone-800/60'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{t.tabLatest}</span>
            </button>
            <button
              onClick={() => setActiveTab('favorites')}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'favorites'
                  ? 'bg-amber-500 text-stone-950 shadow-md'
                  : 'text-stone-400 hover:text-white hover:bg-stone-800/60'
              }`}
            >
              <Heart className="h-3.5 w-3.5" />
              <span>{t.tabFavorites}</span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-2xl border border-stone-800 bg-stone-900/90 pl-10 pr-4 py-2.5 text-xs text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 text-xs"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Genre Filter Chips */}
        <div className="mt-6 flex flex-wrap items-center gap-2 pb-2">
          <button
            onClick={() => setSelectedGenre('all')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              selectedGenre === 'all'
                ? 'border border-amber-500 bg-amber-500/20 text-amber-300'
                : 'border border-stone-800 bg-stone-900/60 text-stone-400 hover:border-stone-700 hover:text-stone-200'
            }`}
          >
            {t.filterAll}
          </button>
          {MUSIC_GENRES.map((g) => (
            <button
              key={g.id}
              onClick={() => setSelectedGenre(g.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                selectedGenre === g.id
                  ? 'border border-amber-500 bg-amber-500/20 text-amber-300'
                  : 'border border-stone-800 bg-stone-900/60 text-stone-400 hover:border-stone-700 hover:text-stone-200'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        {/* Playlist Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSongs.length > 0 ? (
              filteredSongs.map((song) => {
                const isThisPlaying = currentPlayingSongId === song.id && isPlaying;

                return (
                  <motion.div
                    key={song.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className={`group relative rounded-3xl border transition-all duration-300 flex flex-col justify-between overflow-hidden bg-stone-900/80 backdrop-blur-md ${
                      isThisPlaying
                        ? 'border-amber-500 shadow-xl shadow-amber-500/10'
                        : 'border-stone-800 hover:border-stone-700 hover:bg-stone-850'
                    }`}
                  >
                    <div>
                      {/* Top Album Card Artwork */}
                      <div className="relative aspect-video w-full overflow-hidden bg-stone-950">
                        <div className={`absolute inset-0 bg-gradient-to-tr ${song.coverGradient} opacity-80`} />
                        <img
                          src={song.coverUrl}
                          alt={song.title}
                          className="h-full w-full object-cover mix-blend-overlay transition-transform duration-500 group-hover:scale-105"
                        />
                        
                        {/* Gradient shade */}
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                          <span className="rounded-md bg-stone-950/75 border border-stone-800 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-md">
                            {song.genre.toUpperCase()}
                          </span>
                          <span className="rounded-md bg-stone-950/75 border border-stone-800 px-2 py-0.5 text-[11px] font-medium text-stone-300 backdrop-blur-md">
                            {song.bpm} BPM
                          </span>
                        </div>

                        {/* Center Floating Play Button */}
                        <button
                          onClick={() => onPlaySong(song)}
                          className="absolute inset-0 m-auto h-12 w-12 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-amber-300 cursor-pointer"
                          aria-label="Play Track"
                        >
                          {isThisPlaying ? (
                            <Pause className="h-5 w-5 fill-stone-950" />
                          ) : (
                            <Play className="h-5 w-5 fill-stone-950 ml-0.5" />
                          )}
                        </button>

                        {/* Recipient dedication badge */}
                        <div className="absolute bottom-3 left-3 right-3">
                          <p className="text-[11px] text-stone-400">Dédicace pour</p>
                          <p className="text-sm font-black text-white truncate">
                            {song.recipientName}
                          </p>
                        </div>
                      </div>

                      {/* Content Info */}
                      <div className="p-5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 
                            onClick={() => onViewLyricsModal(song)}
                            className="font-bold text-base text-white hover:text-amber-400 cursor-pointer transition-colors line-clamp-1"
                          >
                            {song.title}
                          </h3>
                        </div>

                        {/* Creator & Published time */}
                        <div className="mt-2.5 flex items-center gap-2">
                          <img
                            src={song.creatorAvatar}
                            alt={song.creatorName}
                            className="h-5 w-5 rounded-full object-cover border border-stone-700"
                          />
                          <span className="text-xs text-stone-400">
                            Par <strong className="text-stone-300 font-semibold">{song.creatorName}</strong>
                          </span>
                          <span className="text-stone-600 text-xs">•</span>
                          <span className="text-[11px] text-stone-500">{song.publishedAt}</span>
                        </div>

                        {/* Lyrics preview */}
                        <p className="mt-3 text-xs text-stone-400 line-clamp-2 italic leading-relaxed">
                          &ldquo;{song.lyricsPreview}&rdquo;
                        </p>
                      </div>
                    </div>

                    {/* Bottom Actions Bar */}
                    <div className="border-t border-stone-800/80 px-5 py-3.5 flex items-center justify-between bg-stone-950/40">
                      
                      {/* Left: Likes & Plays Stats */}
                      <div className="flex items-center gap-3 text-xs text-stone-400">
                        <button
                          onClick={(e) => handleLike(song.id, e)}
                          className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                            song.userLiked ? 'text-rose-400 font-bold' : 'hover:text-stone-200'
                          }`}
                        >
                          <Heart className={`h-4 w-4 ${song.userLiked ? 'fill-rose-400 text-rose-400' : ''}`} />
                          <span>{song.likes}</span>
                        </button>

                        <div className="flex items-center gap-1 text-[11px] text-stone-500">
                          <Volume2 className="h-3.5 w-3.5 text-stone-500" />
                          <span>{song.plays}</span>
                        </div>
                      </div>

                      {/* Right: Download & Share */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => handleShare(song, e)}
                          title="Partager le lien"
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone-800 bg-stone-900 text-stone-400 hover:text-white hover:border-stone-700 transition-colors cursor-pointer"
                        >
                          {copiedId === song.id ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
                        </button>

                        <button
                          onClick={(e) => handleDownload(song, e)}
                          title="Télécharger l'Audio & Paroles"
                          className="flex items-center gap-1.5 rounded-lg border border-stone-800 bg-stone-900 px-3 py-1.5 text-xs font-semibold text-stone-300 hover:border-amber-500/60 hover:text-amber-300 transition-all cursor-pointer"
                        >
                          {downloadSuccessId === song.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span className="text-emerald-400">Téléchargé</span>
                            </>
                          ) : (
                            <>
                              <Download className="h-3.5 w-3.5" />
                              <span>{t.downloadBtn}</span>
                            </>
                          )}
                        </button>
                      </div>

                    </div>

                  </motion.div>
                );
              })
            ) : (
              <div className="col-span-full py-16 text-center">
                <Music2 className="mx-auto h-12 w-12 text-stone-600" />
                <p className="mt-4 text-base font-bold text-white">Aucun morceau trouvé</p>
                <p className="mt-1 text-xs text-stone-400">Essayez un autre mot-clé ou filtre de style.</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedGenre('all'); }}
                  className="mt-4 rounded-xl border border-stone-800 bg-stone-900 px-4 py-2 text-xs font-semibold text-amber-400 hover:bg-stone-850"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
