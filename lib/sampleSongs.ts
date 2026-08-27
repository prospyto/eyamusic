import { MusicGenre, Occasion, SampleSong } from '@/types/izimelo';

export const MUSIC_GENRES: MusicGenre[] = [
  {
    id: 'afrobeat',
    name: 'Afrobeat Vibe',
    description: {
      fr: 'Rythmes syncopés entraînants, percussions ensoleillées et cuivres festifs.',
      en: 'Groovy syncopated rhythms, sunny percussions and vibrant celebratory brass.'
    },
    bpm: 112,
    moodTag: 'Festif & Joyeux',
    iconName: 'Flame',
    color: '#F59E0B',
    accentGradient: 'from-amber-500 to-orange-600',
    instruments: ['Kalimba', 'Shakers', 'Polyrhythmic Drums', 'Afro Horns', 'Sub-Bass'],
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'amapiano',
    name: 'Amapiano Groove',
    description: {
      fr: 'Basses profondes Log Drum, pianos jazzy et tempo hypnotique sud-africain.',
      en: 'Deep Log Drum basslines, jazzy Rhodes piano chords and hypnotic South African tempo.'
    },
    bpm: 115,
    moodTag: 'Tendance & Ambiance',
    iconName: 'Sparkles',
    color: '#EC4899',
    accentGradient: 'from-pink-500 to-rose-600',
    instruments: ['Log Drum 808', 'Rhodes Piano', 'Shaker Loop', 'Brass Synth'],
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'zouglou',
    name: 'Zouglou / Ivoirien',
    description: {
      fr: 'L\'énergie légendaire d\'Abidjan, textes percutants, guitares d\'ambiance et chœurs puissants.',
      en: 'Legendary Abidjan party energy, rhythmic claps, lively guitars and energetic crowd response.'
    },
    bpm: 124,
    moodTag: 'Enjaillement Total',
    iconName: 'PartyPopper',
    color: '#10B981',
    accentGradient: 'from-emerald-500 to-teal-600',
    instruments: ['Tam-Tam', 'Lead Guitar', 'Organ Chords', 'Syncopated Claps'],
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'acoustic',
    name: 'Acoustique / Folk Doux',
    description: {
      fr: 'Guitares sèches intimes, piano feutré et mélodies profondément émouvantes.',
      en: 'Intimate acoustic guitars, warm gentle piano and profoundly moving melodies.'
    },
    bpm: 88,
    moodTag: 'Émouvant & Intime',
    iconName: 'Heart',
    color: '#8B5CF6',
    accentGradient: 'from-purple-500 to-indigo-600',
    instruments: ['Nylon Guitar', 'Grand Piano', 'Soft Kick', 'Warm Ambient Pad'],
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'gospel',
    name: 'Gospel & Soul Sacrée',
    description: {
      fr: 'Harmonies vocales grandioses, orgue Hammond et message de gratitude sincère.',
      en: 'Grand vocal harmonies, warm Hammond organ and heartfelt message of gratitude.'
    },
    bpm: 82,
    moodTag: 'Bénédiction & Foi',
    iconName: 'Sun',
    color: '#3B82F6',
    accentGradient: 'from-blue-500 to-cyan-600',
    instruments: ['Hammond Organ', 'Grand Piano', 'Gospel Claps', 'Choir Swells'],
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'rnb',
    name: 'R&B / Slow Jam Romantique',
    description: {
      fr: 'Ambiance suave veloutée, nappes synthé sensuelles et basse ronde chaleureuse.',
      en: 'Velvety smooth romance, sensual synth pads and deep warm bass groove.'
    },
    bpm: 86,
    moodTag: 'Romantique & Doux',
    iconName: 'Moon',
    color: '#D946EF',
    accentGradient: 'from-fuchsia-500 to-pink-600',
    instruments: ['808 Sub', 'Neo-Soul Rhodes', 'Finger Snaps', 'Velvet Bells'],
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'reggae',
    name: 'Reggae Roots & Love',
    description: {
      fr: 'Guitare skank en contre-temps, basse ronde rebondissante et vibes positives.',
      en: 'Offbeat skank guitar, bouncing deep bassline and uplifting conscious vibes.'
    },
    bpm: 78,
    moodTag: 'Positif & Chill',
    iconName: 'Smile',
    color: '#84CC16',
    accentGradient: 'from-lime-500 to-green-600',
    instruments: ['One-Drop Drums', 'Skank Guitar', 'Dub Bass', 'Organ Bubble'],
    imageUrl: 'https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'pop',
    name: 'Pop / Variété Électro',
    description: {
      fr: 'Refrains ultra-mémorables, synthés étincelants et dynamique entraînante.',
      en: 'Ultra-catchy anthemic choruses, sparkling synths and uplifting radio drive.'
    },
    bpm: 120,
    moodTag: 'Radiophonique & Fun',
    iconName: 'Radio',
    color: '#F43F5E',
    accentGradient: 'from-rose-500 to-red-600',
    instruments: ['Punchy Drums', 'Synth Arp', 'Bass Lead', 'Air Sweeps'],
    imageUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&auto=format&fit=crop&q=80'
  }
];

export const OCCASIONS: Occasion[] = [
  {
    id: 'birthday',
    name: { fr: 'Anniversaire', en: 'Birthday' },
    subtitle: { fr: 'Célébrez son jour spécial avec un hymne inoubliable', en: 'Celebrate their special day with a personalized anthem' },
    icon: 'Cake',
    tagline: { fr: 'Le cadeau le plus original au monde', en: 'The most unique gift in the world' },
    defaultVibe: 'Festif, touchant et plein de souvenirs',
    popularGenre: 'afrobeat',
    placeholderAnecdote: {
      fr: 'Elle a 25 ans, adore danser sur l\'afrobeat, son rire légendaire et son voyage inoubliable à Abidjan...',
      en: 'Turning 25, loves dancing to afrobeat, her contagious laugh and that unforgettable trip...'
    }
  },
  {
    id: 'romance',
    name: { fr: 'Amour & Romance', en: 'Love & Romance' },
    subtitle: { fr: 'Une déclaration magique ou un anniversaire de couple', en: 'A magical love confession or anniversary serenade' },
    icon: 'HeartHandshake',
    tagline: { fr: 'Faites battre son cœur en musique', en: 'Make their heart beat with melody' },
    defaultVibe: 'Doux, poétique et passionné',
    popularGenre: 'rnb',
    placeholderAnecdote: {
      fr: 'Notre premier rendez-vous sous la pluie, son regard quand elle sourit et nos projets pour l\'avenir...',
      en: 'Our first date in the rain, the way she smiles and all our future dreams together...'
    }
  },
  {
    id: 'wedding',
    name: { fr: 'Mariage & Fiançailles', en: 'Wedding & Engagement' },
    subtitle: { fr: 'L\'hymne officiel des mariés pour l\'ouverture de bal', en: 'Official couple anthem for the first dance and reception' },
    icon: 'Crown',
    tagline: { fr: 'Gravez leur union pour l\'éternité', en: 'Immortalize their union forever' },
    defaultVibe: 'Majestueux, festif et romantique',
    popularGenre: 'zouglou',
    placeholderAnecdote: {
      fr: 'Rencontrés à l\'université il y a 7 ans, inséparables, leurs deux familles réunies aujourd\'hui pour fêter ça...',
      en: 'Met in college 7 years ago, inseparable soulmates, both families united to celebrate...'
    }
  },
  {
    id: 'tribute',
    name: { fr: 'Hommage & Souvenir', en: 'Tribute & Memory' },
    subtitle: { fr: 'Un hommage poignant pour honorer un être cher', en: 'A poignant heartfelt tribute honoring a loved one' },
    icon: 'Sparkles',
    tagline: { fr: 'Une mélodie éternelle gravée dans les cœurs', en: 'An eternal melody engraved in hearts' },
    defaultVibe: 'Doux, bienveillant, respectueux et chaleureux',
    popularGenre: 'acoustic',
    placeholderAnecdote: {
      fr: 'Papi Moussa, sa sagesse légendaire, ses proverbes sous le manguier, sa générosité sans limite...',
      en: 'Grandpa Moussa, his wise proverbs, kindness and the warmth of his smile...'
    }
  },
  {
    id: 'success',
    name: { fr: 'Diplôme & Réussite', en: 'Graduation & Success' },
    subtitle: { fr: 'Félicitez un nouveau diplômé ou une grande promotion', en: 'Congratulate a graduate or milestone career achievement' },
    icon: 'GraduationCap',
    tagline: { fr: 'Célébrez le fruit d\'un dur labeur', en: 'Celebrate the reward of relentless hard work' },
    defaultVibe: 'Fier, triomphal, motivant et dansant',
    popularGenre: 'amapiano',
    placeholderAnecdote: {
      fr: 'Après 5 ans de sacrifice, Kevin décroche son Master d\'ingénieur avec mention ! La fierté de toute la famille...',
      en: 'After 5 years of dedication, Kevin graduated with honors! Pride of the whole family...'
    }
  },
  {
    id: 'mothers_day',
    name: { fr: 'Fête des Mères / Parents', en: 'Mother\'s & Parent\'s Day' },
    subtitle: { fr: 'Dites « Merci » avec la plus belle des chansons', en: 'Say "Thank you" with the most touching song' },
    icon: 'Heart',
    tagline: { fr: 'Un amour inconditionnel en musique', en: 'Unconditional love in harmony' },
    defaultVibe: 'Reconnaissant, tendre et béni',
    popularGenre: 'gospel',
    placeholderAnecdote: {
      fr: 'Maman chérie, pour tous tes sacrifices, tes plats délicieux et ta voix réconfortante le matin...',
      en: 'Dearest mom, for all your sacrifices, your warmth and comforting morning hugs...'
    }
  }
];

export const SAMPLE_SONGS: SampleSong[] = [
  {
    id: 'song-sarah-25',
    title: 'Joyeux Anniversaire Sarah (25 Ans d\'Éclat)',
    recipientName: 'Sarah',
    occasion: 'birthday',
    genre: 'afrobeat',
    duration: '2:45',
    durationSeconds: 165,
    coverUrl: 'https://picsum.photos/seed/sarah25/600/600',
    coverGradient: 'from-amber-600 via-orange-500 to-yellow-400',
    themeColor: '#F59E0B',
    plays: 48920,
    likes: 3840,
    bpm: 112,
    lyricsPreview: 'Aujourd\'hui on monte le son pour Sarah la reine de la fête ! 25 bougies qui brillent...',
    fullLyrics: `[Intro - Cuivres & Percussions Afrobeat]
Oh oh Sarah ! C'est ton jour aujourd'hui !
De Paris à Abidjan, la famille est réunie !
Let's celebrate, monte le volume !

[Couplet 1]
Vingt-cinq ans de grâce et de sourires éclatants
Partout où tu passes, le soleil devient présent
Ton rire contagieux qui réveille toute la pièce
Ce soir on oublie tout, zéro stress !
Tu te souviens du voyage sous le soleil d'Afrique ?
Ce soir Sarah, l'ambiance est magique !

[Refrain]
Joyeux Anniversaire Sarah, Sarah oh !
Brille comme une étoile, danse sans t'arrêter !
Tous tes amis chantent ton nom en chœur :
Santé, bonheur, amour dans ton cœur !
Eh Sarah oh ! C'est ton anniversaire !

[Couplet 2]
Toujours là pour tes proches, le cœur sur la main
Avec toi dans l'équipe, on ne craint plus demain
Que cette nouvelle année t'apporte le succès
Des voyages, de la joie et de doux projets !

[Pont]
Lève ton verre, danse l'Afrobeat !
Un pas à gauche, un pas à droite !
25 ans de lumière, 25 ans de bonheur !

[Refrain Final]
Joyeux Anniversaire Sarah, Sarah oh !
Que la fête commence, on ne dort pas ce soir !
On t'aime fort Sarah !`,
    sections: [
      { type: 'Intro', lyrics: 'Oh oh Sarah ! C\'est ton jour aujourd\'hui ! Monte le volume !', vocalInstruction: 'Énergie festive et ad-libs enjoués' },
      { type: 'Couplet 1', lyrics: 'Vingt-cinq ans de grâce et de sourires éclatants...', vocalInstruction: 'Chant mélodieux et rythmé' },
      { type: 'Refrain', lyrics: 'Joyeux Anniversaire Sarah, brille comme une étoile !', vocalInstruction: 'Chœur puissant et rassembleur' },
      { type: 'Couplet 2', lyrics: 'Toujours là pour tes proches, le cœur sur la main...', vocalInstruction: 'Chaleureux et bienveillant' },
      { type: 'Outro', lyrics: 'On t\'aime fort Sarah ! Santé et bonheur !', vocalInstruction: 'Acclamations et fondu' }
    ],
    audioStyleConfig: {
      genre: 'afrobeat',
      bpm: 112,
      keyNote: 'F Major'
    }
  },
  {
    id: 'song-aminata-love',
    title: 'Pour Toujours Aminata (Ma Reine)',
    recipientName: 'Aminata',
    occasion: 'romance',
    genre: 'rnb',
    duration: '3:10',
    durationSeconds: 190,
    coverUrl: 'https://picsum.photos/seed/aminatalove/600/600',
    coverGradient: 'from-pink-600 via-purple-600 to-rose-400',
    themeColor: '#D946EF',
    plays: 35210,
    likes: 2940,
    bpm: 86,
    lyricsPreview: 'Depuis ce premier regard sous la pluie, mon cœur ne bat que pour ton prénom...',
    fullLyrics: `[Intro - Rhodes doux & Guitare velours]
Yeah... Aminata...
Cette mélodie est rien que pour toi. Écoute mon cœur...

[Couplet 1]
Je me rappelle encore ce mardi d'automne
Le ciel était gris mais ton sourire résonne
Un seul regard et tout mon monde a changé
Dans tes yeux noirs, j'ai trouvé ma vérité
Ta douceur apaise mes doutes et mes tempêtes
À tes côtés chaque instant est une fête.

[Refrain]
Aminata, ma reine, mon évidence
Dans tes bras j'ai appris la patience
Je te promets le respect, la tendresse et l'amour
Aujourd'hui, demain et pour toujours.
Mon amour pour toi n'a pas de fin.

[Couplet 2]
Merci pour tes fous rires, pour nos matins câlins
Pour cette façon si douce de me prendre la main
On a bâti notre histoire pierre après pierre
Et je suis fier de marcher à ta lumière.

[Outro]
Pour toujours Aminata...
Mon cœur t'appartient.`,
    sections: [
      { type: 'Intro', lyrics: 'Aminata... Cette mélodie est pour toi.', vocalInstruction: 'Voix murmurée et suave' },
      { type: 'Couplet 1', lyrics: "Je me rappelle encore ce mardi d'automne...", vocalInstruction: 'Chant intime et romantique' },
      { type: 'Refrain', lyrics: 'Aminata ma reine, mon évidence...', vocalInstruction: 'Harmonies R&B envoûtantes' },
      { type: 'Outro', lyrics: 'Pour toujours Aminata, je t\'aime.', vocalInstruction: 'Délicat avec réverbe' }
    ],
    audioStyleConfig: {
      genre: 'rnb',
      bpm: 86,
      keyNote: 'Eb Major'
    }
  },
  {
    id: 'song-kevin-diploma',
    title: 'Kevin Le Diplômé (Victoire Amapiano)',
    recipientName: 'Kevin',
    occasion: 'success',
    genre: 'amapiano',
    duration: '2:50',
    durationSeconds: 170,
    coverUrl: 'https://picsum.photos/seed/kevingrad/600/600',
    coverGradient: 'from-indigo-600 via-blue-500 to-cyan-400',
    themeColor: '#3B82F6',
    plays: 52400,
    likes: 4120,
    bpm: 115,
    lyricsPreview: 'Les nuits blanches à réviser, les efforts enfin récompensés ! Félicitations l\'ingénieur...',
    fullLyrics: `[Intro - Log Drum Amapiano & Pianos]
Attention ! Faites de la place pour le boss !
Kevin a validé ! Le diplôme est dans la poche !
Yebo ! Let's go !

[Couplet 1]
Des nuits sans sommeil devant les classeurs
Les révisions tardives pour devenir le meilleur
Certains doutaient mais toi tu n'as rien lâché
Aujourd'hui Kevin, tout le monde va célébrer !
Master d'ingénieur en poche, chapeau bas l'artiste
Ce soir on efface la fatigue de la liste !

[Refrain]
Félicitations Kevin ! Tu as tout déchiré !
Le travail a payé, viens on va danser !
Amapiano dans les baffles, la famille est fière !
Tu as écrit l'histoire, lève la tête vers la lumière !
Kevin oh, champion du monde !

[Couplet 2]
La fierté de maman, le sourire de papa
Tes frères et tes potes sont tous là pour toi
Ce n'est que le début d'un parcours doré
Tout ce que tu touches va briller !

[Outro]
Bravo l'ingénieur ! Kevin numéro 1 !`,
    sections: [
      { type: 'Intro', lyrics: 'Faites de la place pour Kevin le diplômé !', vocalInstruction: 'Ambiance club Amapiano explosive' },
      { type: 'Couplet 1', lyrics: 'Des nuits sans sommeil devant les classeurs...', vocalInstruction: 'Flow percutant' },
      { type: 'Refrain', lyrics: 'Félicitations Kevin ! Tu as tout déchiré !', vocalInstruction: 'Refrain collectif et fédérateur' },
      { type: 'Outro', lyrics: 'Bravo l\'ingénieur ! Tu es le champion !', vocalInstruction: 'Claps et clameur' }
    ],
    audioStyleConfig: {
      genre: 'amapiano',
      bpm: 115,
      keyNote: 'G Minor'
    }
  },
  {
    id: 'song-chloe-david-wedding',
    title: 'L\'Union de Chloé & David (Vive les Mariés)',
    recipientName: 'Chloé & David',
    occasion: 'wedding',
    genre: 'zouglou',
    duration: '3:20',
    durationSeconds: 200,
    coverUrl: 'https://picsum.photos/seed/chloedavid/600/600',
    coverGradient: 'from-emerald-600 via-teal-500 to-amber-400',
    themeColor: '#10B981',
    plays: 29800,
    likes: 2450,
    bpm: 124,
    lyricsPreview: 'Sept ans d\'amour, deux destins qui ne font plus qu\'un sous les applaudissements...',
    fullLyrics: `[Intro - Guitare Zouglou & Cris de Joie]
Aujourd'hui c'est le grand jour !
Chloé et David, que Dieu bénisse votre union !
Dansez, dansez !

[Couplet 1]
Depuis les bancs de la fac où tout a commencé
Regardez ce magnifique chemin traversé
David a trouvé son joyau précieux
Chloé a trouvé son prince courageux
Deux cœurs, deux âmes, une seule alliance
Que votre maison soit remplie d'abondance !

[Refrain]
Vive les mariés ! Chloé et David ooh !
Que la joie demeure, que l'amour grandisse !
Levez les mains, battez des mains pour eux !
Que votre vie soit un voyage merveilleux !

[Couplet 2]
Quand les deux familles se réunissent dans la fête
L'ambiance est trop chaude, personne ne s'arrête !
Prenez soin l'un de l'autre chaque jour qui passe
Dans le bonheur, les rires et la grâce.`,
    sections: [
      { type: 'Intro', lyrics: 'Aujourd\'hui c\'est le grand jour de Chloé et David !', vocalInstruction: 'Ambiance festive mariage' },
      { type: 'Couplet 1', lyrics: 'Depuis les bancs de la fac où tout a commencé...', vocalInstruction: 'Chant Zouglou vivant' },
      { type: 'Refrain', lyrics: 'Vive les mariés ! Chloé et David !', vocalInstruction: 'Refrain entraînant pour danser' }
    ],
    audioStyleConfig: {
      genre: 'zouglou',
      bpm: 124,
      keyNote: 'C Major'
    }
  },
  {
    id: 'song-maman-fatou',
    title: 'Merci Maman Fatou (Mon Ange Gardien)',
    recipientName: 'Maman Fatou',
    occasion: 'mothers_day',
    genre: 'gospel',
    duration: '3:15',
    durationSeconds: 195,
    coverUrl: 'https://picsum.photos/seed/mamanfatou/600/600',
    coverGradient: 'from-blue-600 via-indigo-500 to-cyan-300',
    themeColor: '#3B82F6',
    plays: 41200,
    likes: 3890,
    bpm: 80,
    lyricsPreview: 'Pour tes prières du matin, tes mains qui m\'ont nourri et ton amour sans condition...',
    fullLyrics: `[Intro - Orgue Hammond & Piano Chaleureux]
Maman... Ce chant est l'écho de ma reconnaissance infinie...
Que Dieu te bénisse.

[Couplet 1]
Tu t'es levée si tôt chaque matin que Dieu fait
Pour que rien ne me manque, pour sécher mes regrets
Tes prières silencieuses ont guidé chacun de mes pas
Dans les moments sombres, mon refuge c'était tes bras
Tu m'as appris la droiture, le respect et la foi
Tout ce que je suis aujourd'hui, je le dois à toi.

[Refrain]
Merci Maman Fatou, trésor de ma vie
Que le ciel t'accorde une longue vie et la paix
Ton sourire est le plus beau cadeau de la terre
Je t'aime plus que les mots ne sauraient le dire
Maman d'amour, mon ange béni.

[Outro]
Que la grâce t'accompagne toujours Maman.`,
    sections: [
      { type: 'Intro', lyrics: 'Maman... Ce chant est pour toi.', vocalInstruction: 'Vocal spirituel et doux' },
      { type: 'Couplet 1', lyrics: 'Tu t\'es levée si tôt chaque matin que Dieu fait...', vocalInstruction: 'Émotion sincère et profonde' },
      { type: 'Refrain', lyrics: 'Merci Maman Fatou, trésor de ma vie !', vocalInstruction: 'Chœur Gospel transcendant' }
    ],
    audioStyleConfig: {
      genre: 'gospel',
      bpm: 80,
      keyNote: 'Bb Major'
    }
  },
  {
    id: 'song-papi-moussa-tribute',
    title: 'Les Souvenirs de Papi Moussa (Éternel)',
    recipientName: 'Papi Moussa',
    occasion: 'tribute',
    genre: 'acoustic',
    duration: '3:05',
    durationSeconds: 185,
    coverUrl: 'https://picsum.photos/seed/papimoussa/600/600',
    coverGradient: 'from-stone-700 via-amber-800 to-yellow-600',
    themeColor: '#8B5CF6',
    plays: 24100,
    likes: 2100,
    bpm: 76,
    lyricsPreview: 'Sous le grand arbre du village, tes contes et ta sagesse résonnent pour toujours...',
    fullLyrics: `[Intro - Guitare acoustique délicate]
Pour Papi Moussa... Ton héritage vit en chacun de nous.

[Couplet 1]
Les yeux fermés je revois ton sourire bienveillant
Assis à l'ombre du grand manguier au soleil couchant
Tes histoires qui nous apprenaient la valeur du respect
Ta voix posée qui calmait toutes les tempêtes
Tu es parti mais ton souvenir reste gravé
Comme un phare éternel sur notre chemin tracé.

[Refrain]
Repose en paix Papi Moussa, gardien de nos mémoires
Dans le ciel étoilé brille ta belle histoire
Nous garderons tes valeurs, tes sourires et ta foi
Jusqu'au bout du voyage, nous penserons à toi.`,
    sections: [
      { type: 'Intro', lyrics: 'Pour Papi Moussa...', vocalInstruction: 'Voix posée et émouvante' },
      { type: 'Couplet 1', lyrics: 'Les yeux fermés je revois ton sourire bienveillant...', vocalInstruction: 'Guitare intime et pure' },
      { type: 'Refrain', lyrics: 'Repose en paix Papi Moussa, gardien de nos mémoires...', vocalInstruction: 'Chant poignant et lumineux' }
    ],
    audioStyleConfig: {
      genre: 'acoustic',
      bpm: 76,
      keyNote: 'G Major'
    }
  }
];
