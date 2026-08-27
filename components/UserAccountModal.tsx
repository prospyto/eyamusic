'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  X, 
  Sparkles, 
  Music, 
  Disc3, 
  Check, 
  Download, 
  Share2, 
  LogOut, 
  Plus, 
  ShieldCheck,
  CreditCard,
  Heart
} from 'lucide-react';
import { Language, UserProfile, PublishedSong } from '@/types/izimelo';
import { TRANSLATIONS } from '@/lib/translations';
import { StorageService } from '@/lib/storageService';

interface UserAccountModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  onOpenStudio: () => void;
  onPlaySong: (song: PublishedSong) => void;
}

export function UserAccountModal({
  lang,
  isOpen,
  onClose,
  onOpenStudio,
  onPlaySong
}: UserAccountModalProps) {
  const t = TRANSLATIONS[lang].account;
  const [user, setUser] = useState<UserProfile>(() => StorageService.getCurrentUser());
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [userSongs, setUserSongs] = useState<PublishedSong[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    const syncUserData = () => {
      const currentUser = StorageService.getCurrentUser();
      setUser(currentUser);
      setEditName(currentUser.name);
      setEditEmail(currentUser.email);
      
      const allCommunity = StorageService.getCommunitySongs();
      const myPublished = allCommunity.filter(s => s.creatorId === currentUser.id);
      setUserSongs(myPublished);
    };

    const timer = setTimeout(syncUserData, 0);
    window.addEventListener('storage', syncUserData);
    window.addEventListener('pito-storage-update', syncUserData);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('storage', syncUserData);
      window.removeEventListener('pito-storage-update', syncUserData);
    };
  }, [isOpen]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = StorageService.updateUser({
      name: editName.trim() || user.name,
      email: editEmail.trim() || user.email
    });
    setUser(updated);
    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-stone-950/85 p-4 backdrop-blur-xl animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-2xl rounded-3xl border border-stone-800 bg-stone-900 shadow-2xl overflow-hidden my-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-800 px-6 py-4 bg-stone-950/60">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <User className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-bold text-base text-white">{t.title}</h2>
              <p className="text-xs text-stone-400">{t.subtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-800 bg-stone-850 text-stone-400 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Profile Card & Stats */}
        <div className="p-6 space-y-6">
          
          {/* User Info Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-stone-950/60 border border-stone-800 p-5">
            <div className="flex items-center gap-4">
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="h-14 w-14 rounded-2xl object-cover border-2 border-amber-500/40"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-lg text-white">{user.name}</h3>
                  <span className="rounded bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-[10px] font-bold text-amber-300 uppercase">
                    Plan {user.plan}
                  </span>
                </div>
                <p className="text-xs text-stone-400 mt-0.5">{user.email}</p>
              </div>
            </div>

            <button
              onClick={() => setIsEditing(!isEditing)}
              className="self-start sm:self-auto rounded-xl border border-stone-700 bg-stone-800 px-4 py-2 text-xs font-semibold text-stone-200 hover:border-amber-500/60 hover:text-amber-300 transition-all cursor-pointer"
            >
              {isEditing ? 'Annuler' : 'Modifier mon profil'}
            </button>
          </div>

          {/* Edit Form Drawer */}
          {isEditing && (
            <form onSubmit={handleSaveProfile} className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Modifier mes informations</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-stone-400 block mb-1">Nom / Prénom</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full rounded-xl border border-stone-800 bg-stone-900 px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-stone-400 block mb-1">Email</label>
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full rounded-xl border border-stone-800 bg-stone-900 px-3 py-2 text-xs text-white focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-amber-400 cursor-pointer"
              >
                Enregistrer les modifications
              </button>
            </form>
          )}

          {savedSuccess && (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3 text-xs text-emerald-400 flex items-center gap-2">
              <Check className="h-4 w-4" />
              <span>Profil mis à jour avec succès !</span>
            </div>
          )}

          {/* Credits & Pricing Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-stone-950/40 border border-stone-800/80 p-4 text-center">
              <span className="text-[11px] text-stone-400 block">Crédits Chansons</span>
              <span className="text-2xl font-black text-amber-400 mt-1 block">{user.creditsRemaining}</span>
              <span className="text-[10px] text-stone-500">Prêts à générer</span>
            </div>
            <div className="rounded-2xl bg-stone-950/40 border border-stone-800/80 p-4 text-center">
              <span className="text-[11px] text-stone-400 block">Titres Publiés</span>
              <span className="text-2xl font-black text-white mt-1 block">{userSongs.length}</span>
              <span className="text-[10px] text-stone-500">Dans la playlist</span>
            </div>
            <div className="col-span-2 sm:col-span-1 rounded-2xl bg-stone-950/40 border border-stone-800/80 p-4 text-center">
              <span className="text-[11px] text-stone-400 block">Tarif Chanson</span>
              <span className="text-2xl font-black text-emerald-400 mt-1 block">100 F</span>
              <span className="text-[10px] text-stone-500">Par morceau</span>
            </div>
          </div>

          {/* User Published Songs List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Music className="h-4 w-4 text-amber-400" />
                <span>{t.myPublished} ({userSongs.length})</span>
              </h4>

              <button
                onClick={() => {
                  onClose();
                  onOpenStudio();
                }}
                className="flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Nouvelle chanson</span>
              </button>
            </div>

            {userSongs.length > 0 ? (
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {userSongs.map((song) => (
                  <div
                    key={song.id}
                    className="flex items-center justify-between rounded-xl border border-stone-800 bg-stone-950/60 p-3 hover:border-stone-700 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={song.coverUrl}
                        alt={song.title}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-xs font-bold text-white">{song.title}</p>
                        <p className="text-[11px] text-stone-400">Pour {song.recipientName} • {song.genre.toUpperCase()}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          onClose();
                          onPlaySong(song);
                        }}
                        className="rounded-lg bg-amber-500/20 border border-amber-500/40 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-amber-500 hover:text-stone-950 transition-all cursor-pointer"
                      >
                        Écouter
                      </button>
                      <button
                        onClick={() => {
                          StorageService.downloadLyricsFile(song);
                          StorageService.downloadAudioFile(song);
                        }}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-stone-800 bg-stone-900 text-stone-400 hover:text-white"
                        title="Télécharger"
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-stone-800 p-8 text-center bg-stone-950/30">
                <Disc3 className="mx-auto h-8 w-8 text-stone-600 animate-spin" style={{ animationDuration: '10s' }} />
                <p className="mt-2 text-xs text-stone-400">{t.noSongsYet}</p>
                <button
                  onClick={() => {
                    onClose();
                    onOpenStudio();
                  }}
                  className="mt-3 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-amber-400 cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{t.createFirst} (100 F)</span>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
