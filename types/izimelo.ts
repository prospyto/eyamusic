export type Language = 'fr' | 'en';

export type MusicGenreId = 
  | 'afrobeat'
  | 'amapiano'
  | 'zouglou'
  | 'acoustic'
  | 'gospel'
  | 'rnb'
  | 'reggae'
  | 'pop';

export type OccasionId = 
  | 'birthday'
  | 'romance'
  | 'wedding'
  | 'tribute'
  | 'success'
  | 'mothers_day'
  | 'fathers_day'
  | 'apology'
  | 'friendship'
  | 'baby_shower';

export interface MusicGenre {
  id: MusicGenreId;
  name: string;
  description: { fr: string; en: string };
  bpm: number;
  moodTag: string;
  iconName: string;
  color: string;
  accentGradient: string;
  instruments: string[];
  imageUrl?: string;
}

export interface Occasion {
  id: OccasionId;
  name: { fr: string; en: string };
  subtitle: { fr: string; en: string };
  icon: string;
  tagline: { fr: string; en: string };
  defaultVibe: string;
  popularGenre: MusicGenreId;
  placeholderAnecdote: { fr: string; en: string };
}

export interface SongSection {
  type: 'Intro' | 'Couplet 1' | 'Verse 1' | 'Refrain' | 'Chorus' | 'Couplet 2' | 'Verse 2' | 'Pont' | 'Bridge' | 'Refrain Final' | 'Final Chorus' | 'Outro';
  lyrics: string;
  chords?: string;
  vocalInstruction?: string;
}

export interface GeneratedSong {
  id: string;
  title: string;
  recipientName: string;
  occasion: OccasionId;
  genre: MusicGenreId;
  mood: string;
  bpm: number;
  key: string;
  vocalStyle: string;
  dedicationMessage: string;
  sections: SongSection[];
  fullLyrics: string;
  coverImage?: string;
  coverUrl?: string;
  coverGradient: string;
  themeColor: string;
  createdAt: string;
  durationSeconds: number;
  userAnecdotes?: string;
}

export interface SampleSong {
  id: string;
  title: string;
  recipientName: string;
  occasion: OccasionId;
  genre: MusicGenreId;
  duration: string;
  durationSeconds: number;
  coverUrl: string;
  coverGradient: string;
  themeColor: string;
  plays: number;
  likes: number;
  bpm: number;
  lyricsPreview: string;
  fullLyrics: string;
  sections: SongSection[];
  audioStyleConfig: {
    genre: MusicGenreId;
    bpm: number;
    keyNote: string;
  };
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  creditsRemaining: number;
  plan: 'free' | 'solo' | 'celebration' | 'vip';
  createdAt: string;
}

export interface PublishedSong {
  id: string;
  title: string;
  recipientName: string;
  senderName: string;
  creatorId: string;
  creatorName: string;
  creatorAvatar: string;
  occasion: OccasionId;
  genre: MusicGenreId;
  duration: string;
  durationSeconds: number;
  coverUrl: string;
  coverGradient: string;
  themeColor: string;
  plays: number;
  likes: number;
  downloads: number;
  bpm: number;
  lyricsPreview: string;
  fullLyrics: string;
  sections: SongSection[];
  audioUrl?: string;
  isPublished: boolean;
  publishedAt: string;
  userLiked?: boolean;
}

export interface CreationFormData {
  recipientName: string;
  relationship: string;
  occasion: OccasionId;
  occasionDetails?: string;
  ageOrYear?: string;
  genre: MusicGenreId;
  mood: string;
  anecdotes: string;
  insideJokes?: string;
  qualities: string;
  language: 'fr' | 'en' | 'lingala_fr' | 'yoruba_en' | 'spanish';
  senderName: string;
  tempoPreference: 'fast' | 'medium' | 'slow';
  autoPublishToPlaylist?: boolean;
}
