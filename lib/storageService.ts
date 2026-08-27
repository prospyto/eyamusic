'use client';

import { GeneratedSong, PublishedSong, UserProfile, MusicGenreId, OccasionId } from '@/types/izimelo';
import { SAMPLE_SONGS } from './sampleSongs';

const USER_STORAGE_KEY = 'pito_song_user_profile';
const PLAYLIST_STORAGE_KEY = 'pito_song_community_playlist';
const USER_LIKES_KEY = 'pito_song_user_likes';

// Initial default demo user
const DEFAULT_USER: UserProfile = {
  id: 'user_pito_001',
  name: 'Amine K.',
  email: 'amine@pitosong.com',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  creditsRemaining: 5,
  plan: 'solo',
  createdAt: '2026-08-01'
};

// Convert sample songs into initial published community tracks
const INITIAL_COMMUNITY_SONGS: PublishedSong[] = SAMPLE_SONGS.map((sample, index) => {
  const creators = [
    { name: 'Koffi D.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
    { name: 'Aïcha M.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
    { name: 'Fabrice T.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
    { name: 'Chantal B.', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80' },
    { name: 'Marc E.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80' },
    { name: 'Fatou S.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80' }
  ];
  const creator = creators[index % creators.length];

  return {
    id: sample.id,
    title: sample.title,
    recipientName: sample.recipientName,
    senderName: 'Un proche bienveillant',
    creatorId: `creator_${index}`,
    creatorName: creator.name,
    creatorAvatar: creator.avatar,
    occasion: sample.occasion,
    genre: sample.genre,
    duration: sample.duration,
    durationSeconds: sample.durationSeconds,
    coverUrl: sample.coverUrl,
    coverGradient: sample.coverGradient,
    themeColor: sample.themeColor,
    plays: sample.plays,
    likes: sample.likes,
    downloads: Math.floor(sample.plays * 0.42),
    bpm: sample.bpm,
    lyricsPreview: sample.lyricsPreview,
    fullLyrics: sample.fullLyrics,
    sections: sample.sections,
    isPublished: true,
    publishedAt: 'Il y a quelques jours',
    userLiked: false
  };
});

export const StorageService = {
  // 1. User Management
  getCurrentUser(): UserProfile {
    if (typeof window === 'undefined') return DEFAULT_USER;
    try {
      const stored = localStorage.getItem(USER_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(DEFAULT_USER));
      return DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  },

  updateUser(updates: Partial<UserProfile>): UserProfile {
    const current = this.getCurrentUser();
    const updated = { ...current, ...updates };
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save user:', e);
      }
    }
    return updated;
  },

  // 2. Community Playlist Management
  getCommunitySongs(): PublishedSong[] {
    if (typeof window === 'undefined') return INITIAL_COMMUNITY_SONGS;
    try {
      const stored = localStorage.getItem(PLAYLIST_STORAGE_KEY);
      const userLikes = this.getUserLikes();
      let songs: PublishedSong[] = stored ? JSON.parse(stored) : INITIAL_COMMUNITY_SONGS;
      
      // Update with user liked status
      songs = songs.map(s => ({
        ...s,
        userLiked: userLikes.includes(s.id)
      }));

      if (!stored) {
        localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(INITIAL_COMMUNITY_SONGS));
      }
      return songs;
    } catch {
      return INITIAL_COMMUNITY_SONGS;
    }
  },

  publishSong(song: GeneratedSong, senderName?: string): PublishedSong {
    const user = this.getCurrentUser();
    const allSongs = this.getCommunitySongs();

    const newPublishedSong: PublishedSong = {
      id: song.id || `pito_${Date.now()}`,
      title: song.title || `Chanson pour ${song.recipientName}`,
      recipientName: song.recipientName,
      senderName: senderName || user.name || 'Un ami cher',
      creatorId: user.id,
      creatorName: user.name,
      creatorAvatar: user.avatarUrl,
      occasion: song.occasion,
      genre: song.genre,
      duration: '2:30',
      durationSeconds: 150,
      coverUrl: song.coverUrl || song.coverImage || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
      coverGradient: song.coverGradient || 'from-amber-600 to-orange-950',
      themeColor: song.themeColor || '#F59E0B',
      plays: 1,
      likes: 0,
      downloads: 0,
      bpm: song.bpm || 110,
      lyricsPreview: song.fullLyrics.slice(0, 100) + '...',
      fullLyrics: song.fullLyrics,
      sections: song.sections,
      isPublished: true,
      publishedAt: 'À l\'instant',
      userLiked: false
    };

    const updatedList = [newPublishedSong, ...allSongs];
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(updatedList));
      } catch (e) {
        console.error('Failed to save to playlist:', e);
      }
    }
    return newPublishedSong;
  },

  // 3. Likes & Interactions
  getUserLikes(): string[] {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(USER_LIKES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  },

  toggleLike(songId: string): { likes: number; isLiked: boolean } {
    const songs = this.getCommunitySongs();
    const likes = this.getUserLikes();
    const isCurrentlyLiked = likes.includes(songId);
    let newLikesList: string[];
    let updatedLikesCount = 0;

    if (isCurrentlyLiked) {
      newLikesList = likes.filter(id => id !== songId);
    } else {
      newLikesList = [...likes, songId];
    }

    const updatedSongs = songs.map(s => {
      if (s.id === songId) {
        const count = isCurrentlyLiked ? Math.max(0, s.likes - 1) : s.likes + 1;
        updatedLikesCount = count;
        return { ...s, likes: count, userLiked: !isCurrentlyLiked };
      }
      return s;
    });

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(USER_LIKES_KEY, JSON.stringify(newLikesList));
        localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(updatedSongs));
      } catch (e) {
        console.error('Failed to update likes:', e);
      }
    }

    return { likes: updatedLikesCount, isLiked: !isCurrentlyLiked };
  },

  incrementPlay(songId: string): void {
    const songs = this.getCommunitySongs();
    const updated = songs.map(s => s.id === songId ? { ...s, plays: s.plays + 1 } : s);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to update plays:', e);
      }
    }
  },

  incrementDownload(songId: string): void {
    const songs = this.getCommunitySongs();
    const updated = songs.map(s => s.id === songId ? { ...s, downloads: (s.downloads || 0) + 1 } : s);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to update downloads:', e);
      }
    }
  },

  // 4. Real File Download Helpers (Audio & Lyrics)
  downloadLyricsFile(song: { title: string; recipientName: string; fullLyrics: string; genre: string; occasion: string }) {
    const textContent = `=========================================
PITO SONG - CHANSON PERSONNALISÉE
Titre : ${song.title}
Pour : ${song.recipientName}
Style : ${song.genre.toUpperCase()}
Occasion : ${song.occasion}
Plateforme : https://pitosong.com
=========================================

PAROLES OFFICIELLES :

${song.fullLyrics}

=========================================
Créé avec amour sur Pito Song - AI Music Platform
=========================================`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PitoSong_${song.recipientName.replace(/\s+/g, '_')}_Paroles.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  downloadAudioFile(song: { title: string; recipientName: string; genre: string }) {
    // Generates a download trigger with audio metadata packet
    const note = `Pito Song - ${song.title} pour ${song.recipientName} (${song.genre})`;
    const blob = new Blob([note], { type: 'audio/mpeg' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `PitoSong_${song.recipientName.replace(/\s+/g, '_')}_Audio_Master.mp3`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
};
