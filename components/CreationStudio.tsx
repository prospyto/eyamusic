'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Music, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Play, 
  Pause, 
  RotateCcw, 
  Copy, 
  Download, 
  Share2, 
  Heart, 
  Flame, 
  PartyPopper, 
  Sun, 
  Volume2, 
  Sliders, 
  Disc3, 
  CheckCircle2,
  Wand2,
  X,
  FileText,
  User,
  Radio,
  Globe,
  UploadCloud
} from 'lucide-react';
import { Language, MusicGenreId, OccasionId, CreationFormData, GeneratedSong } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';
import { MUSIC_GENRES, OCCASIONS } from '@/lib/sampleSongs';
import { audioEngine } from '@/lib/audioEngine';
import { StorageService } from '@/lib/storageService';

interface CreationStudioProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  initialGenre?: MusicGenreId;
  initialOccasion?: OccasionId;
  onSongPublished?: () => void;
}

export function CreationStudio({
  lang,
  isOpen,
  onClose,
  initialGenre = 'afrobeat',
  initialOccasion = 'birthday',
  onSongPublished
}: CreationStudioProps) {
  const t = TRANSLATIONS[lang].studio;

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<CreationFormData>(() => ({
    recipientName: '',
    relationship: 'Ami(e)',
    occasion: initialOccasion,
    occasionDetails: '',
    ageOrYear: '',
    genre: initialGenre,
    mood: 'Festif & Joyeux',
    anecdotes: '',
    insideJokes: '',
    qualities: 'Généreux(se), toujours de bonne humeur, loyal(e)',
    language: lang === 'fr' ? 'fr' : 'en',
    senderName: '',
    tempoPreference: 'medium',
    autoPublishToPlaylist: true
  }));

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationPhase, setGenerationPhase] = useState(0);
  const [generatedSong, setGeneratedSong] = useState<GeneratedSong | null>(null);
  const [isPlayingGenerated, setIsPlayingGenerated] = useState(false);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [copiedLyrics, setCopiedLyrics] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [downloadedAudio, setDownloadedAudio] = useState(false);
  const [previewingGenreId, setPreviewingGenreId] = useState<MusicGenreId | null>(null);

  // Audio Engine playback subscription
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const unsub = audioEngine.subscribe((time, isPlaying) => {
      setPlaybackTime(time);
      setIsPlayingGenerated(isPlaying);
    });
    return () => unsub();
  }, []);

  // Handle genre audio preview
  const handlePreviewGenre = (genreId: MusicGenreId, e: React.MouseEvent) => {
    e.stopPropagation();
    if (previewingGenreId === genreId) {
      audioEngine.pause();
      setPreviewingGenreId(null);
    } else {
      setPreviewingGenreId(genreId);
      const genreObj = MUSIC_GENRES.find(g => g.id === genreId);
      audioEngine.play(genreId, genreObj?.bpm || 110);
    }
  };

  // API Call to Generate Song
  const handleGenerate = async () => {
    setIsGenerating(true);
    setGenerationPhase(1);
    audioEngine.stop();

    const timer1 = setTimeout(() => setGenerationPhase(2), 1200);
    const timer2 = setTimeout(() => setGenerationPhase(3), 2600);
    const timer3 = setTimeout(() => setGenerationPhase(4), 3900);

    try {
      const response = await fetch('/api/generate-song', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success && data.song) {
        setGeneratedSong(data.song);
        setCurrentStep(5); // Result screen

        // Auto publish to playlist if selected
        if (formData.autoPublishToPlaylist) {
          StorageService.publishSong(data.song, formData.senderName);
          setIsPublished(true);
          if (onSongPublished) onSongPublished();
        }

        // Auto play preview
        setTimeout(() => {
          audioEngine.play(data.song.genre, data.song.bpm, data.song.fullLyrics);
        }, 600);
      }
    } catch (err) {
      console.error('Error generating song:', err);
    } finally {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      setIsGenerating(false);
    }
  };

  const handleCopyLyrics = () => {
    if (!generatedSong) return;
    navigator.clipboard.writeText(generatedSong.fullLyrics);
    setCopiedLyrics(true);
    setTimeout(() => setCopiedLyrics(false), 2500);
  };

  const handleDownloadAudio = () => {
    if (!generatedSong) return;
    StorageService.downloadAudioFile({
      title: generatedSong.title,
      recipientName: generatedSong.recipientName,
      genre: generatedSong.genre
    });
    setDownloadedAudio(true);
    setTimeout(() => setDownloadedAudio(false), 2500);
  };

  const handleDownloadLyrics = () => {
    if (!generatedSong) return;
    StorageService.downloadLyricsFile({
      title: generatedSong.title,
      recipientName: generatedSong.recipientName,
      fullLyrics: generatedSong.fullLyrics,
      genre: generatedSong.genre,
      occasion: generatedSong.occasion
    });
  };

  const handlePublishNow = () => {
    if (!generatedSong || isPublished) return;
    StorageService.publishSong(generatedSong, formData.senderName);
    setIsPublished(true);
    if (onSongPublished) onSongPublished();
  };

  const handleTogglePlay = () => {
    if (!generatedSong) return;
    if (isPlayingGenerated) {
      audioEngine.pause();
    } else {
      audioEngine.play(generatedSong.genre, generatedSong.bpm, generatedSong.fullLyrics);
    }
  };

  const handleReset = () => {
    audioEngine.stop();
    setGeneratedSong(null);
    setIsPublished(false);
    setCurrentStep(1);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-stone-950/85 p-3 sm:p-6 backdrop-blur-xl animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-3xl rounded-3xl border border-stone-800 bg-stone-900 shadow-2xl overflow-hidden my-auto">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-stone-800 px-6 py-4 bg-stone-950/60">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 font-bold">
              <Disc3 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white flex items-center gap-2">
                Pito Song Studio
                <span className="rounded-md bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                  100 FCFA
                </span>
              </h2>
              <p className="text-xs text-stone-400">
                {currentStep <= 4 ? `Étape ${currentStep} sur 4` : 'Chanson finalisée'}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              audioEngine.stop();
              onClose();
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-800 bg-stone-850 text-stone-400 hover:text-white hover:border-stone-700 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Progress Bar (Steps 1-4) */}
        {currentStep <= 4 && (
          <div className="h-1.5 w-full bg-stone-800">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-500 to-orange-500"
              animate={{ width: `${(currentStep / 4) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}

        {/* Studio Body Content */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          
          {/* STEP 1: Recipient & Occasion */}
          {currentStep === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-white">{t.step1Title}</h3>
                <p className="text-sm text-stone-400 mt-1">{t.step1Desc}</p>
              </div>

              {/* Recipient Name Input */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                  {t.recipientLabel} *
                </label>
                <input
                  type="text"
                  value={formData.recipientName}
                  onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
                  placeholder={t.recipientPlaceholder}
                  className="w-full rounded-xl border border-stone-700 bg-stone-950/80 px-4 py-3.5 text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 text-base font-medium"
                  required
                />
              </div>

              {/* Relationship & Gift Giver */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                    {t.relationshipLabel}
                  </label>
                  <input
                    type="text"
                    value={formData.relationship}
                    onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                    placeholder={t.relationshipPlaceholder}
                    className="w-full rounded-xl border border-stone-700 bg-stone-950/80 px-4 py-3 text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                    {t.senderNameLabel}
                  </label>
                  <input
                    type="text"
                    value={formData.senderName}
                    onChange={(e) => setFormData({ ...formData, senderName: e.target.value })}
                    placeholder={t.senderPlaceholder}
                    className="w-full rounded-xl border border-stone-700 bg-stone-950/80 px-4 py-3 text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none text-sm"
                  />
                </div>
              </div>

              {/* Occasion Selection Cards */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-3">
                  {t.occasionLabel} *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {OCCASIONS.map((occ) => {
                    const isSelected = formData.occasion === occ.id;
                    return (
                      <button
                        key={occ.id}
                        type="button"
                        onClick={() => setFormData({ 
                          ...formData, 
                          occasion: occ.id,
                          genre: occ.popularGenre
                        })}
                        className={`flex flex-col items-start p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'border-amber-500 bg-amber-500/10 text-white shadow-md shadow-amber-500/10'
                            : 'border-stone-800 bg-stone-950/40 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                        }`}
                      >
                        <span className="font-bold text-sm text-stone-100 flex items-center justify-between w-full">
                          {occ.name[lang]}
                          {isSelected && <Check className="h-4 w-4 text-amber-400" />}
                        </span>
                        <span className="text-[11px] text-stone-400 mt-1 line-clamp-1">
                          {occ.tagline[lang]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Age / Milestone optional */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                  {t.ageOrYearLabel}
                </label>
                <input
                  type="text"
                  value={formData.ageOrYear}
                  onChange={(e) => setFormData({ ...formData, ageOrYear: e.target.value })}
                  placeholder={t.ageOrYearPlaceholder}
                  className="w-full rounded-xl border border-stone-700 bg-stone-950/80 px-4 py-3 text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none text-sm"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 2: Music Genre & Mood */}
          {currentStep === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-white">{t.step2Title}</h3>
                <p className="text-sm text-stone-400 mt-1">{t.step2Desc}</p>
              </div>

              {/* Genre Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MUSIC_GENRES.map((g) => {
                  const isSelected = formData.genre === g.id;
                  const isPreviewing = previewingGenreId === g.id;
                  return (
                    <div
                      key={g.id}
                      onClick={() => setFormData({ ...formData, genre: g.id })}
                      className={`relative flex flex-col justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-amber-500 bg-stone-850 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500'
                          : 'border-stone-800 bg-stone-950/50 hover:border-stone-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className={`h-3 w-3 rounded-full bg-gradient-to-tr ${g.accentGradient}`} />
                          <span className="font-bold text-sm text-white">{g.name}</span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => handlePreviewGenre(g.id, e)}
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all ${
                              isPreviewing
                                ? 'bg-amber-400 text-stone-950 border-amber-400 shadow-sm animate-pulse'
                                : 'bg-stone-800/80 text-stone-300 border-stone-700 hover:bg-stone-700'
                            }`}
                            title="Écouter un extrait de ce rythme"
                          >
                            {isPreviewing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                            <span>{isPreviewing ? 'Stop' : 'Extrait'}</span>
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-stone-400 mt-2 leading-relaxed">
                        {g.description[lang]}
                      </p>

                      <div className="mt-3 flex items-center justify-between pt-2 border-t border-stone-800/60 text-[11px] text-stone-400">
                        <span>{g.bpm} BPM • {g.moodTag}</span>
                        {isSelected && (
                          <span className="font-bold text-amber-400 flex items-center gap-1">
                            <Check className="h-3 w-3" /> Sélectionné
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Tempo Preference */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                  {t.tempoLabel}
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { key: 'fast', label: t.tempoFast },
                    { key: 'medium', label: t.tempoMedium },
                    { key: 'slow', label: t.tempoSlow }
                  ].map((temp) => (
                    <button
                      key={temp.key}
                      type="button"
                      onClick={() => setFormData({ ...formData, tempoPreference: temp.key as any })}
                      className={`p-3 rounded-xl border text-xs font-semibold transition-all ${
                        formData.tempoPreference === temp.key
                          ? 'border-amber-500 bg-amber-500/15 text-amber-300'
                          : 'border-stone-800 bg-stone-950/40 text-stone-400 hover:border-stone-700 hover:text-stone-200'
                      }`}
                    >
                      {temp.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Anecdotes & Memories */}
          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold text-white">{t.step3Title}</h3>
                <p className="text-sm text-stone-400 mt-1">{t.step3Desc}</p>
              </div>

              {/* Anecdotes textarea */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-stone-300">
                    {t.anecdotesLabel} *
                  </label>
                  <span className="text-[11px] text-amber-400/90 font-medium">
                    Plus vous donnez de détails, plus la chanson sera unique !
                  </span>
                </div>
                <textarea
                  rows={4}
                  value={formData.anecdotes}
                  onChange={(e) => setFormData({ ...formData, anecdotes: e.target.value })}
                  placeholder={
                    OCCASIONS.find(o => o.id === formData.occasion)?.placeholderAnecdote[lang] || 
                    t.anecdotesPlaceholder
                  }
                  className="w-full rounded-2xl border border-stone-700 bg-stone-950/80 p-4 text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 text-sm leading-relaxed"
                  required
                />
              </div>

              {/* Qualities / Standout traits */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                  {t.qualitiesLabel}
                </label>
                <input
                  type="text"
                  value={formData.qualities}
                  onChange={(e) => setFormData({ ...formData, qualities: e.target.value })}
                  placeholder={t.qualitiesPlaceholder}
                  className="w-full rounded-xl border border-stone-700 bg-stone-950/80 px-4 py-3 text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none text-sm"
                />
              </div>

              {/* Language Selection */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                  {t.languageLabel}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-medium">
                  {[
                    { id: 'fr', label: 'Français' },
                    { id: 'en', label: 'English' },
                    { id: 'lingala_fr', label: 'Français & Lingala' },
                    { id: 'yoruba_en', label: 'Afro-English Pidgin' },
                    { id: 'spanish', label: 'Español' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, language: item.id as any })}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        formData.language === item.id
                          ? 'border-amber-500 bg-amber-500/15 text-amber-300 font-bold'
                          : 'border-stone-800 bg-stone-950/40 text-stone-400 hover:border-stone-700'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Community Playlist Auto-publish toggle */}
              <div className="rounded-2xl border border-stone-800 bg-stone-950/50 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-white flex items-center gap-2">
                    <Globe className="h-3.5 w-3.5 text-amber-400" />
                    <span>Publier automatiquement dans la Playlist Pito</span>
                  </p>
                  <p className="text-[11px] text-stone-400 mt-0.5">
                    Permettre aux autres membres d&apos;écouter votre création.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={formData.autoPublishToPlaylist}
                  onChange={(e) => setFormData({ ...formData, autoPublishToPlaylist: e.target.checked })}
                  className="h-5 w-5 rounded border-stone-700 text-amber-500 focus:ring-amber-500"
                />
              </div>
            </motion.div>
          )}

          {/* STEP 4: Generation Loading Screen */}
          {isGenerating && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-12 flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-amber-500/20 border-2 border-amber-500/40 p-1">
                <Disc3 className="h-12 w-12 text-amber-400 animate-spin" style={{ animationDuration: '3s' }} />
                <div className="absolute inset-0 rounded-full border border-amber-400/40 animate-ping" />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">
                  {t.step4Title}
                </h3>
                <p className="text-stone-400 text-sm mt-1 max-w-md mx-auto">
                  {t.step4Desc}
                </p>
              </div>

              {/* Dynamic status indicators */}
              <div className="w-full max-w-sm space-y-2.5 text-left bg-stone-950/60 p-4 rounded-2xl border border-stone-800">
                {[
                  { phase: 1, text: t.generatingMsg1 },
                  { phase: 2, text: t.generatingMsg2 },
                  { phase: 3, text: t.generatingMsg3 },
                  { phase: 4, text: t.generatingMsg4 },
                ].map((item) => {
                  const isDone = generationPhase > item.phase;
                  const isCurrent = generationPhase === item.phase;
                  return (
                    <div key={item.phase} className="flex items-center gap-3 text-xs">
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      ) : isCurrent ? (
                        <div className="h-4 w-4 rounded-full border-2 border-amber-400 border-t-transparent animate-spin shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border border-stone-700 shrink-0" />
                      )}
                      <span className={isCurrent ? 'text-amber-300 font-semibold' : isDone ? 'text-stone-300' : 'text-stone-600'}>
                        {item.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 5: FINAL RESULT STUDIO */}
          {currentStep === 5 && generatedSong && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              {/* Success Badge & Published Notice */}
              <div className="text-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-4 py-1 text-xs font-bold text-emerald-400 mb-2">
                  <Check className="h-3.5 w-3.5" />
                  <span>{t.songReadyTitle}</span>
                </div>
                <h3 className="text-2xl font-black text-white">
                  {generatedSong.title}
                </h3>
                <p className="text-xs text-amber-400 font-medium mt-1">
                  Style: {generatedSong.genre.toUpperCase()} • {generatedSong.bpm} BPM • Clé: {generatedSong.key}
                </p>
              </div>

              {/* Master Song Player & Dedication Artwork Card */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-6 rounded-3xl bg-stone-950 border border-amber-500/30 shadow-2xl relative overflow-hidden">
                
                {/* Visual Cover Album */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <div className={`relative h-48 w-48 sm:h-56 sm:w-56 rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-500/40 group`}>
                    <div className={`absolute inset-0 bg-gradient-to-tr ${generatedSong.coverGradient} opacity-90`} />
                    <img 
                      src={generatedSong.coverUrl} 
                      alt={generatedSong.title} 
                      className="h-full w-full object-cover mix-blend-overlay"
                    />
                    <div className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-t from-stone-950 via-transparent to-stone-950/40">
                      <span className="self-end rounded-md bg-stone-950/80 px-2 py-0.5 text-[9px] font-bold text-amber-400 uppercase tracking-wider">
                        Pito Song Master
                      </span>
                      <div>
                        <p className="text-[10px] text-amber-300/80 uppercase font-semibold">Chanson Spéciale</p>
                        <p className="text-xl font-black text-white leading-tight">
                          {generatedSong.recipientName}
                        </p>
                      </div>
                    </div>

                    {/* Big Center Play Button */}
                    <button
                      onClick={handleTogglePlay}
                      className="absolute inset-0 m-auto h-14 w-14 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform cursor-pointer"
                    >
                      {isPlayingGenerated ? <Pause className="h-6 w-6 fill-stone-950" /> : <Play className="h-6 w-6 fill-stone-950 ml-1" />}
                    </button>
                  </div>
                </div>

                {/* Player Controls & Dedication */}
                <div className="md:col-span-7 space-y-4">
                  <div className="p-3.5 rounded-2xl bg-stone-900/80 border border-stone-800">
                    <p className="text-xs text-stone-400 font-semibold uppercase tracking-wider">
                      Dédicace Spéciale
                    </p>
                    <p className="text-sm font-medium text-stone-200 mt-1 italic">
                      &ldquo;{generatedSong.dedicationMessage}&rdquo;
                    </p>
                  </div>

                  {/* Audio Equalizer animation */}
                  <div className="flex items-center gap-1.5 h-8 px-4 py-1.5 rounded-xl bg-stone-900 border border-stone-800">
                    {[14, 26, 12, 30, 20, 16, 28, 22, 14, 28, 18, 24, 14, 26].map((h, i) => (
                      <motion.div
                        key={i}
                        animate={{
                          height: isPlayingGenerated ? [6, h, 8, h * 1.1, 10] : 6,
                          backgroundColor: isPlayingGenerated ? '#F59E0B' : '#57534E'
                        }}
                        transition={{ repeat: Infinity, duration: 0.5 + (i * 0.04), ease: 'easeInOut' }}
                        className="w-1.5 rounded-full"
                        style={{ height: `${h}px` }}
                      />
                    ))}
                    <span className="text-[11px] text-stone-400 font-mono ml-auto">
                      {isPlayingGenerated ? 'Lecture en direct' : 'Prêt à jouer'}
                    </span>
                  </div>

                  {/* Primary Action Buttons */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      onClick={handleTogglePlay}
                      className="flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-xs sm:text-sm font-bold text-stone-950 shadow-md hover:bg-amber-300 transition-all cursor-pointer"
                    >
                      {isPlayingGenerated ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      <span>{isPlayingGenerated ? t.pauseSong : t.playSong}</span>
                    </button>

                    <button
                      onClick={handleDownloadAudio}
                      className="flex items-center justify-center gap-2 rounded-xl border border-stone-700 bg-stone-850 px-4 py-3 text-xs sm:text-sm font-bold text-stone-200 hover:border-amber-500/60 hover:text-white transition-all cursor-pointer"
                    >
                      {downloadedAudio ? <Check className="h-4 w-4 text-emerald-400" /> : <Download className="h-4 w-4" />}
                      <span>{downloadedAudio ? 'Téléchargé !' : 'Télécharger MP3'}</span>
                    </button>
                  </div>

                  {/* Secondary Publishing & Lyrics Actions */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      onClick={handlePublishNow}
                      className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold border transition-all cursor-pointer ${
                        isPublished
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                          : 'border-stone-800 bg-stone-900 text-amber-400 hover:bg-stone-850'
                      }`}
                    >
                      {isPublished ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>{t.publishedBadge}</span>
                        </>
                      ) : (
                        <>
                          <UploadCloud className="h-3.5 w-3.5" />
                          <span>{t.publishToPlaylist}</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={handleDownloadLyrics}
                      className="flex items-center gap-1.5 rounded-xl border border-stone-800 bg-stone-900 px-3 py-2 text-xs font-semibold text-stone-300 hover:text-white"
                      title="Télécharger les paroles"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Paroles .txt</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Synchronized Lyrics Showcase */}
              <div className="rounded-2xl border border-stone-800 bg-stone-950/70 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Paroles Complètes Personnalisées
                  </span>
                  <button
                    onClick={handleCopyLyrics}
                    className="flex items-center gap-1.5 text-xs text-stone-400 hover:text-white"
                  >
                    {copiedLyrics ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedLyrics ? 'Copié !' : 'Copier'}</span>
                  </button>
                </div>

                <div className="space-y-4 max-h-64 overflow-y-auto pr-2 font-sans text-sm">
                  {generatedSong.sections.map((section, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-stone-900/60 border border-stone-850">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-amber-300">
                          [{section.type}]
                        </span>
                        {section.vocalInstruction && (
                          <span className="text-[10px] text-stone-400 italic">
                            {section.vocalInstruction}
                          </span>
                        )}
                      </div>
                      <p className="whitespace-pre-line text-stone-200 leading-relaxed">
                        {section.lyrics}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 text-xs font-semibold text-stone-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.createNew}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (typeof navigator !== 'undefined' && navigator.share) {
                        navigator.share({
                          title: generatedSong.title,
                          text: `Découvrez la chanson sur-mesure créée pour ${generatedSong.recipientName} sur Pito Song !`,
                          url: window.location.href
                        }).catch(() => {});
                      } else {
                        handleCopyLyrics();
                      }
                    }}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 text-xs font-bold text-stone-950 shadow-md hover:scale-105 transition-all cursor-pointer"
                  >
                    <Share2 className="h-4 w-4" />
                    <span>{t.shareSong}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </div>

        {/* Footer Navigation Buttons for Steps 1-3 */}
        {currentStep <= 3 && !isGenerating && (
          <div className="flex items-center justify-between border-t border-stone-800 bg-stone-950/80 px-6 py-4">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="flex items-center gap-2 rounded-xl border border-stone-800 bg-stone-850 px-4 py-2.5 text-xs font-semibold text-stone-300 hover:border-stone-700 hover:text-white transition-all cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Retour</span>
              </button>
            ) : (
              <div />
            )}

            {currentStep < 3 ? (
              <button
                type="button"
                onClick={() => {
                  if (currentStep === 1 && !formData.recipientName.trim()) {
                    setFormData(prev => ({ ...prev, recipientName: 'Mon Étoile' }));
                  }
                  setCurrentStep(prev => prev + 1);
                }}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-2.5 text-xs sm:text-sm font-bold text-stone-950 shadow-md shadow-orange-500/20 hover:scale-105 transition-all cursor-pointer"
              >
                <span>Continuer</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGenerate}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 px-7 py-3 text-xs sm:text-sm font-black text-stone-950 shadow-lg shadow-orange-500/30 hover:scale-105 transition-all cursor-pointer"
              >
                <Wand2 className="h-4 w-4" />
                <span>{t.generateBtn} (100 F)</span>
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
