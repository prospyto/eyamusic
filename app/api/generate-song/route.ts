import { GoogleGenAI, Type } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      recipientName,
      relationship,
      occasion,
      occasionDetails,
      ageOrYear,
      genre,
      mood,
      anecdotes,
      insideJokes,
      qualities,
      language = 'fr',
      senderName,
      tempoPreference = 'medium',
    } = body;

    const apiKey = process.env.GEMINI_API_KEY;

    // Build standard prompt for song generation
    const systemInstruction = `You are Izimelo's master AI song generator and hit producer.
Your mission is to compose a deeply personalized, catchy, emotionally resonant, and rhythmically authentic custom song.
The song should reflect the recipient's identity, real life memories, inside jokes, and the emotional spirit of the occasion.
Genres include Afrobeat (sunny syncopation, horns, joy), Amapiano (smooth log drums, swagger), Zouglou (Abidjan party energy, claps, humor), Acoustic (gentle guitar, tear-jerking warmth), Gospel (gratitude, faith, blessings), R&B (smooth romance), Pop, Reggae.

Format the output strictly as valid JSON matching the requested schema.`;

    const userPrompt = `Generate a personalized song for:
- Recipient Name: ${recipientName || 'Mon Ami'}
- Relationship: ${relationship || 'Ami proche'}
- Occasion: ${occasion || 'Anniversaire'} ${occasionDetails ? `(${occasionDetails})` : ''}
- Age or Milestone: ${ageOrYear || ''}
- Musical Genre: ${genre || 'afrobeat'}
- Mood/Vibe: ${mood || 'Festif et émouvant'}
- Personal Anecdotes & Memories: ${anecdotes || 'Un rire incroyable, des moments mémorables passés ensemble'}
- Inside Jokes: ${insideJokes || ''}
- Key Qualities: ${qualities || 'Généreux, souriant, toujours présent'}
- Gift Giver (From): ${senderName || 'Tes proches'}
- Tempo Preference: ${tempoPreference}
- Lyrics Language: ${language === 'en' ? 'English' : 'Français (avec touches d\'argot festif ou expressions affectueuses authentiques selon le style)'}

Write rich, rhyme-rich lyrics structured with Intro, Verse 1, Chorus, Verse 2, Bridge, Final Chorus, and Outro.
Ensure the chorus is super catchy and repeats the recipient's name in a memorable way!`;

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            },
          },
        });

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: userPrompt,
          config: {
            systemInstruction,
            temperature: 0.85,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: 'Catchy title of the custom song' },
                styleLabel: { type: Type.STRING, description: 'Short stylistic label e.g. Afrobeat Hit or Acoustic Ballad' },
                bpm: { type: Type.INTEGER, description: 'Suggested tempo BPM between 70 and 130' },
                key: { type: Type.STRING, description: 'Musical key signature e.g. F Major or A Minor' },
                vocalDescription: { type: Type.STRING, description: 'Description of vocal delivery and backing choir' },
                dedicationMessage: { type: Type.STRING, description: 'Short 2-line heartfelt audio dedication from the sender' },
                themeColor: { type: Type.STRING, description: 'Hex color matching the mood e.g. #F59E0B' },
                coverGradient: { type: Type.STRING, description: 'Tailwind gradient classes e.g. from-amber-500 via-orange-600 to-yellow-400' },
                sections: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      type: { type: Type.STRING, description: 'Section name like Intro, Couplet 1, Refrain, Couplet 2, Pont, Refrain Final, Outro' },
                      lyrics: { type: Type.STRING, description: 'Rhyming lyrics for this section' },
                      vocalInstruction: { type: Type.STRING, description: 'Tip on how to sing or perform this section' }
                    },
                    required: ['type', 'lyrics']
                  }
                },
                fullLyrics: { type: Type.STRING, description: 'All lyrics combined with section headers in brackets' }
              },
              required: ['title', 'bpm', 'key', 'sections', 'fullLyrics', 'dedicationMessage']
            }
          }
        });

        if (response.text) {
          const parsed = JSON.parse(response.text.trim());
          return NextResponse.json({
            success: true,
            song: {
              ...parsed,
              id: `izimelo-${Date.now()}`,
              recipientName: recipientName || 'Star',
              occasion,
              genre: genre || 'afrobeat',
              mood: mood || 'Festif',
              durationSeconds: 180,
              createdAt: new Date().toISOString(),
              coverUrl: `https://picsum.photos/seed/${encodeURIComponent(recipientName || 'gift')}/600/600`
            }
          });
        }
      } catch (err) {
        console.warn('Gemini API call warning, falling back to algorithmic composer:', err);
      }
    }

    // High quality Algorithmic Fallback Composer if API key is not present or temporary network
    const fallbackSong = generateAlgorithmicSong({
      recipientName: recipientName || 'Sarah',
      relationship: relationship || 'notre rayon de soleil',
      occasion: occasion || 'birthday',
      genre: genre || 'afrobeat',
      mood: mood || 'Joyeux et festif',
      anecdotes: anecdotes || 'Son rire inoubliable et sa joie de vivre contagieuse',
      qualities: qualities || 'Généreuse, brillante et toujours souriante',
      senderName: senderName || 'Ceux qui t\'aiment',
      ageOrYear: ageOrYear || '',
      language: language || 'fr',
      tempoPreference: tempoPreference || 'medium'
    });

    return NextResponse.json({
      success: true,
      song: fallbackSong
    });

  } catch (error) {
    console.error('Error generating song:', error);
    return NextResponse.json(
      { error: 'Failed to generate song. Please try again.' },
      { status: 500 }
    );
  }
}

// Intelligent fallback composer tailored to occasion & genre
function generateAlgorithmicSong(params: {
  recipientName: string;
  relationship: string;
  occasion: string;
  genre: string;
  mood: string;
  anecdotes: string;
  qualities: string;
  senderName: string;
  ageOrYear: string;
  language: string;
  tempoPreference: string;
}) {
  const isEn = params.language === 'en';
  const name = params.recipientName;
  const milestone = params.ageOrYear ? ` (${params.ageOrYear})` : '';

  let bpm = 112;
  let themeColor = '#F59E0B';
  let coverGradient = 'from-amber-500 via-orange-600 to-yellow-400';
  let key = 'F Major';
  let styleLabel = 'Afrobeat Vibe';

  if (params.genre === 'amapiano') {
    bpm = 115;
    themeColor = '#EC4899';
    coverGradient = 'from-pink-600 via-rose-600 to-purple-600';
    key = 'G Minor';
    styleLabel = 'Amapiano Groove';
  } else if (params.genre === 'zouglou') {
    bpm = 124;
    themeColor = '#10B981';
    coverGradient = 'from-emerald-600 via-teal-600 to-lime-500';
    key = 'C Major';
    styleLabel = 'Zouglou Ivoirien';
  } else if (params.genre === 'acoustic') {
    bpm = 85;
    themeColor = '#8B5CF6';
    coverGradient = 'from-purple-600 via-indigo-600 to-rose-400';
    key = 'G Major';
    styleLabel = 'Acoustique Intime';
  } else if (params.genre === 'gospel') {
    bpm = 80;
    themeColor = '#3B82F6';
    coverGradient = 'from-blue-600 via-cyan-500 to-indigo-500';
    key = 'Bb Major';
    styleLabel = 'Gospel & Chœur Sacré';
  } else if (params.genre === 'rnb') {
    bpm = 86;
    themeColor = '#D946EF';
    coverGradient = 'from-fuchsia-600 via-purple-700 to-pink-500';
    key = 'Eb Major';
    styleLabel = 'R&B / Slow Jam';
  }

  let title = isEn
    ? `The Anthem for ${name}${milestone}`
    : `L'Hymne de ${name}${milestone}`;

  if (params.occasion === 'birthday') {
    title = isEn ? `Happy Birthday ${name} (Celebrate Life)` : `Joyeux Anniversaire ${name} (La Fête)`;
  } else if (params.occasion === 'romance') {
    title = isEn ? `Forever With ${name} (My Love)` : `Pour Toujours ${name} (Mon Cœur)`;
  } else if (params.occasion === 'wedding') {
    title = isEn ? `The Wedding of ${name}` : `Le Grand Jour de ${name}`;
  } else if (params.occasion === 'success') {
    title = isEn ? `Victory & Honors for ${name}` : `La Victoire de ${name} (Le Champion)`;
  } else if (params.occasion === 'tribute') {
    title = isEn ? `In Loving Memory of ${name}` : `Les Souvenirs Éternels de ${name}`;
  }

  const sections = isEn
    ? [
        {
          type: 'Intro',
          lyrics: `Turn up the volume for ${name}!\nThis moment is dedicated to you, with love from ${params.senderName}!`,
          vocalInstruction: 'Energetic spoken intro with hype ad-libs'
        },
        {
          type: 'Verse 1',
          lyrics: `Today the spotlight is shining on ${name}\nKnown for being ${params.qualities}\nRemembering: ${params.anecdotes}\nEvery single day you bring pure sunshine to our lives.`,
          vocalInstruction: 'Rhythmic melodic vocal flow'
        },
        {
          type: 'Chorus',
          lyrics: `Sing it loud for ${name}, ${name} oh!\nShine your light, let your smile glow!\nHealth, prosperity and endless joy,\nNothing in this world can tear us apart, yeah!`,
          vocalInstruction: 'Full uplifting chorus with rich harmonies'
        },
        {
          type: 'Verse 2',
          lyrics: `You lift us all up, always giving with your heart\nA true legend from the very start\nMay all your biggest dreams come true today\nAs we celebrate you in every single way.`,
          vocalInstruction: 'Warm, heartfelt delivery'
        },
        {
          type: 'Bridge',
          lyrics: `One step left, one step right, let the rhythm take control!\n${name}, you have a heart of pure gold!`,
          vocalInstruction: 'Building tension with percussion accents'
        },
        {
          type: 'Final Chorus',
          lyrics: `Sing it loud for ${name}, ${name} oh!\nShine your light, let your smile glow!\nWe love you ${name}!`,
          vocalInstruction: 'Climactic explosion of vocal joy'
        },
        {
          type: 'Outro',
          lyrics: `To ${name}, with all our hearts, from ${params.senderName}!\nCheers to many more years!`,
          vocalInstruction: 'Cheering background applause and fade'
        }
      ]
    : [
        {
          type: 'Intro',
          lyrics: `Monte le son pour ${name} !\nCe morceau est fait sur-mesure pour toi, de la part de ${params.senderName} !\nQue la fête commence !`,
          vocalInstruction: 'Ambiance festive, ad-libs chaleureux et cuivres'
        },
        {
          type: 'Couplet 1',
          lyrics: `Aujourd'hui la lumière est posée sur ${name}\nToujours ${params.qualities}\nOn se souvient tous de : ${params.anecdotes}\nPartout où tu passes, la joie et les rires s'enflamment !`,
          vocalInstruction: 'Chant mélodieux et cadence entraînante'
        },
        {
          type: 'Refrain',
          lyrics: `Chantez le nom de ${name}, ${name} oh !\nFais briller ton sourire, danse au rythme du tempo !\nSanté, bonheur, succès et longue vie,\nCe soir on célèbre l'amour et l'énergie !`,
          vocalInstruction: 'Refrain rassembleur avec chœurs puissants'
        },
        {
          type: 'Couplet 2',
          lyrics: `Le cœur sur la main pour tous ceux qui t'entourent,\nMerci pour ta force, ta présence et ton amour\nQue cette année t'apporte la paix et la réussite\nDans tous tes projets, que le meilleur s'invite !`,
          vocalInstruction: 'Voix chaude et sincère'
        },
        {
          type: 'Pont',
          lyrics: `Battez des mains, levez les verres bien haut !\nPour ${name}, il n'y a pas plus beau cadeau !`,
          vocalInstruction: 'Montée en puissance avec percussions'
        },
        {
          type: 'Refrain Final',
          lyrics: `Chantez le nom de ${name}, ${name} oh !\nFais briller ton sourire, danse au rythme du tempo !\nOn t'aime fort ${name} !`,
          vocalInstruction: 'Explosion finale avec harmonies vocales'
        },
        {
          type: 'Outro',
          lyrics: `Pour ${name}, avec tout notre amour, signé ${params.senderName} !\nÀ la tienne !`,
          vocalInstruction: 'Applaudissements et fondu musical'
        }
      ];

  const fullLyrics = sections.map(s => `[${s.type}]\n${s.lyrics}`).join('\n\n');

  return {
    id: `izimelo-${Date.now()}`,
    title,
    recipientName: name,
    occasion: params.occasion,
    genre: params.genre,
    mood: params.mood,
    bpm,
    key,
    styleLabel,
    vocalStyle: 'Chant chaleureux et entraînant avec chœurs harmonieux',
    dedicationMessage: isEn
      ? `Dedicated to ${name} with infinite love and gratitude, from ${params.senderName}.`
      : `Dédié à ${name} avec tout notre amour et notre admiration, de la part de ${params.senderName}.`,
    themeColor,
    coverGradient,
    sections,
    fullLyrics,
    durationSeconds: 180,
    createdAt: new Date().toISOString(),
    coverUrl: `https://picsum.photos/seed/${encodeURIComponent(name)}/600/600`
  };
}
