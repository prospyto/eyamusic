'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Volume2, 
  RotateCw,
  MoveHorizontal,
  Flame,
  LayoutGrid,
  Disc3
} from 'lucide-react';
import { Language, MusicGenreId, MusicGenre } from '@/types/izimelo';
import { audioEngine } from '@/lib/audioEngine';

interface ImageWheelProps {
  genres: MusicGenre[];
  lang: Language;
  onSelectGenre: (genre: MusicGenreId) => void;
  playingGenre: MusicGenreId | null;
  onTogglePlayGenre: (genreId: MusicGenreId, bpm: number) => void;
}

export function ImageWheel({
  genres,
  lang,
  onSelectGenre,
  playingGenre,
  onTogglePlayGenre
}: ImageWheelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Wheel physics state
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'wheel' | 'grid'>('wheel');

  const startXRef = useRef(0);
  const currentRotationRef = useRef(0);
  const velocityRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);

  const itemCount = genres.length;
  const angleStep = 360 / itemCount;

  // Responsive radius & dimension calculation
  const [wheelRadius, setWheelRadius] = useState(380);
  const [cardWidth, setCardWidth] = useState(260);
  const [stageHeight, setStageHeight] = useState(440);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window === 'undefined') return;
      const width = window.innerWidth;
      if (width < 380) {
        setWheelRadius(210);
        setCardWidth(190);
        setStageHeight(380);
      } else if (width < 500) {
        setWheelRadius(240);
        setCardWidth(210);
        setStageHeight(390);
      } else if (width < 640) {
        setWheelRadius(270);
        setCardWidth(230);
        setStageHeight(400);
      } else if (width < 1024) {
        setWheelRadius(330);
        setCardWidth(250);
        setStageHeight(420);
      } else {
        setWheelRadius(380);
        setCardWidth(260);
        setStageHeight(440);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update refs to avoid re-binding loops
  useEffect(() => {
    currentRotationRef.current = rotation;
  }, [rotation]);

  // Acceleration on window scroll (boosts forward rotation in the same direction)
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaY = Math.abs(currentScrollY - lastScrollY);
      lastScrollY = currentScrollY;

      // Accelerate wheel rotation gently in the forward direction on scroll
      const scrollBoost = deltaY * 0.04;
      velocityRef.current = Math.min(velocityRef.current + scrollBoost, 2.5);

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        // settles back
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  // Main physics loop (Inertia + Calm Unidirectional Auto-rotation)
  useEffect(() => {
    let lastTick = performance.now();

    const loop = (now: number) => {
      // Calculate real delta time in seconds for frame-rate independent rotation
      const deltaSec = Math.min((now - lastTick) / 1000, 0.1);
      lastTick = now;

      if (!isDragging) {
        // Apply inertia dampening for manual drags
        velocityRef.current *= 0.92;
        if (Math.abs(velocityRef.current) < 0.01) {
          velocityRef.current = 0;
        }

        // Calm, elegant single-direction rotation (5.5 deg/sec)
        // Stops completely (0 deg/s) when hovering, touching, or when a track is playing
        const isInteractingWithCard = hoveredIndex !== null || playingGenre !== null;
        const autoSpeed = (isAutoRotating && !isInteractingWithCard) ? 5.5 : 0;

        const frameAutoDelta = autoSpeed * deltaSec;
        const totalDelta = (velocityRef.current * deltaSec * 60) + frameAutoDelta;

        if (totalDelta !== 0) {
          currentRotationRef.current += totalDelta;
          setRotation(currentRotationRef.current);
        }
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isDragging, isAutoRotating, hoveredIndex, playingGenre]);

  // Pointer drag handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    startXRef.current = e.clientX;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const now = performance.now();
    const deltaX = e.clientX - lastXRef.current;
    const deltaTime = Math.max(now - lastTimeRef.current, 1);

    // Dynamic rotation angle from pixel drag
    const rotDelta = (deltaX / 3.2);
    currentRotationRef.current += rotDelta;
    setRotation(currentRotationRef.current);

    // Compute instantaneous velocity for inertia
    velocityRef.current = (deltaX / deltaTime) * 12;

    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  // Step rotation helpers
  const rotateToPrev = () => {
    velocityRef.current = -2.8;
  };

  const rotateToNext = () => {
    velocityRef.current = 2.8;
  };

  // Find the currently front-facing genre
  const normalizedRot = ((rotation % 360) + 360) % 360;
  const activeIndex = Math.round((360 - normalizedRot) / angleStep) % itemCount;
  const frontGenre = genres[(activeIndex + itemCount) % itemCount];

  return (
    <div className="w-full select-none">
      {/* Top Bar: View Mode Switch & Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8 max-w-5xl mx-auto px-2 sm:px-4">
        {/* Active Focus Pill */}
        <div className="flex items-center gap-2 rounded-full bg-stone-900/90 border border-stone-800 px-3.5 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs backdrop-blur-md max-w-full overflow-hidden">
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span className="text-stone-400 font-medium whitespace-nowrap">
            {lang === 'fr' ? 'En vedette :' : 'Featured :'}
          </span>
          <span className="font-bold text-amber-300 truncate">
            {frontGenre?.name} ({frontGenre?.bpm} BPM)
          </span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center">
          {/* Wheel / Grid Toggle */}
          <div className="flex items-center rounded-xl bg-stone-900 border border-stone-800 p-0.5 sm:p-1">
            <button
              onClick={() => setViewMode('wheel')}
              className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'wheel'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'text-stone-400 hover:text-white'
              }`}
              title="3D Ring Wheel"
            >
              <Disc3 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>3D Wheel</span>
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-amber-500 text-stone-950 shadow-md font-bold'
                  : 'text-stone-400 hover:text-white'
              }`}
              title="Standard Grid"
            >
              <LayoutGrid className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span>{lang === 'fr' ? 'Grille' : 'Grid'}</span>
            </button>
          </div>

          {/* Auto rotate toggle */}
          {viewMode === 'wheel' && (
            <button
              onClick={() => setIsAutoRotating(!isAutoRotating)}
              className={`flex items-center gap-1 sm:gap-1.5 rounded-xl border px-2.5 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                isAutoRotating
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                  : 'border-stone-800 bg-stone-900/80 text-stone-400 hover:text-white'
              }`}
            >
              <RotateCw className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${isAutoRotating ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
              <span className="hidden xs:inline sm:inline">{isAutoRotating ? (lang === 'fr' ? 'Auto' : 'Auto-Spin') : (lang === 'fr' ? 'Pause' : 'Paused')}</span>
            </button>
          )}

          {/* Previous / Next buttons */}
          {viewMode === 'wheel' && (
            <div className="flex items-center gap-1">
              <button
                onClick={rotateToPrev}
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-stone-800 bg-stone-900/80 text-stone-300 hover:bg-stone-800 hover:text-amber-300 transition-all cursor-pointer"
                aria-label="Previous style"
              >
                <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
              <button
                onClick={rotateToNext}
                className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-stone-800 bg-stone-900/80 text-stone-300 hover:bg-stone-800 hover:text-amber-300 transition-all cursor-pointer"
                aria-label="Next style"
              >
                <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3D WHEEL MODE */}
      {viewMode === 'wheel' ? (
        <div className="relative w-full overflow-hidden py-4 sm:py-8">
          {/* Ambient Lighting & Stage Center Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[250px] sm:h-[350px] bg-gradient-to-r from-amber-500/15 via-orange-500/20 to-yellow-500/15 blur-[90px] sm:blur-[120px] rounded-full pointer-events-none -z-10" />

          {/* Interactive Drag Stage */}
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative mx-auto flex items-center justify-center cursor-grab active:cursor-grabbing touch-pan-y my-2"
            style={{
              height: `${stageHeight}px`,
              perspective: '1600px',
              perspectiveOrigin: '50% 50%'
            }}
          >
            {/* Cylindrical 3D Ring - Offset by -wheelRadius so front-facing card is at Z = 0 */}
            <div
              className="relative w-0 h-0 will-change-transform"
              style={{
                transformStyle: 'preserve-3d',
                transform: `translateZ(-${wheelRadius}px) rotateY(${rotation}deg)`
              }}
            >
              {genres.map((genre, index) => {
                const itemAngle = index * angleStep;
                const isPlaying = playingGenre === genre.id;
                const isHovered = hoveredIndex === index;

                // Relative angle to viewer to compute front-facing depth
                const relativeAngle = ((itemAngle + rotation) % 360 + 360) % 360;
                const cosAngle = Math.cos((relativeAngle * Math.PI) / 180);
                const isFrontFacing = cosAngle > 0.02;
                
                // Hide cards in the back hemisphere completely (no reversed mirrored text)
                const opacity = isFrontFacing ? Math.max(0.15, Math.pow(cosAngle, 0.75)) : 0;
                const pointerEvents = (isFrontFacing && cosAngle > 0.3) ? 'auto' : 'none';

                return (
                  <div
                    key={genre.id}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onTouchStart={() => setHoveredIndex(index)}
                    onTouchEnd={() => setHoveredIndex(null)}
                    onTouchCancel={() => setHoveredIndex(null)}
                    className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform transition-opacity duration-200"
                    style={{
                      width: `${cardWidth}px`,
                      transformStyle: 'preserve-3d',
                      transform: `rotateY(${itemAngle}deg) translateZ(${wheelRadius}px)`,
                      opacity: opacity,
                      pointerEvents: pointerEvents as 'auto' | 'none',
                      visibility: isFrontFacing ? 'visible' : 'hidden',
                      backfaceVisibility: 'hidden',
                      zIndex: Math.round(cosAngle * 100)
                    }}
                  >
                    {/* Card Container */}
                    <div
                      className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl border transition-all duration-300 backdrop-blur-xl ${
                        isPlaying
                          ? 'border-amber-400 bg-stone-900 shadow-2xl shadow-amber-500/30 ring-2 ring-amber-400 scale-[1.02]'
                          : isHovered
                          ? 'border-amber-500/60 bg-stone-900 shadow-xl shadow-stone-950/80 scale-[1.01]'
                          : 'border-stone-800/90 bg-stone-950 shadow-lg shadow-black/80'
                      }`}
                    >
                      {/* Image Header with Gradient Overlay */}
                      <div className="relative h-28 sm:h-34 w-full overflow-hidden">
                        {genre.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={genre.imageUrl}
                            alt={genre.name}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                        ) : (
                          <div className={`h-full w-full bg-gradient-to-tr ${genre.accentGradient}`} />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/50 to-transparent" />

                        {/* BPM & Mood Badge */}
                        <div className="absolute top-2 sm:top-2.5 left-2 sm:left-2.5 flex items-center gap-1.5">
                          <span className="rounded-full bg-black/80 backdrop-blur-md px-2 py-0.5 text-[10px] font-mono font-bold text-amber-300 border border-amber-400/30">
                            {genre.bpm} BPM
                          </span>
                        </div>

                        {/* Top Right Floating Icon */}
                        <div className="absolute top-2 sm:top-2.5 right-2 sm:right-2.5">
                          <div className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg bg-stone-950/90 backdrop-blur-md border border-stone-700 text-amber-400 shadow-md">
                            <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                          </div>
                        </div>

                        {/* Title over image bottom */}
                        <div className="absolute bottom-2 left-2.5 sm:left-3 right-2.5 sm:right-3">
                          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-amber-400 block truncate">
                            {genre.moodTag}
                          </span>
                          <h3 className="text-sm sm:text-base font-black text-white group-hover:text-amber-300 transition-colors drop-shadow-md truncate">
                            {genre.name}
                          </h3>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-2.5 sm:p-3.5">
                        <p className="text-[11px] text-stone-400 line-clamp-2 leading-relaxed h-7">
                          {genre.description[lang]}
                        </p>

                        {/* Instruments Chips */}
                        <div className="mt-2 flex flex-wrap gap-1 h-6 sm:h-7 overflow-hidden content-start">
                          {genre.instruments.slice(0, 3).map((inst, i) => (
                            <span
                              key={i}
                              className="rounded-md bg-stone-900 px-1.5 py-0.5 text-[9px] font-medium text-stone-400 border border-stone-800"
                            >
                              {inst}
                            </span>
                          ))}
                          {genre.instruments.length > 3 && (
                            <span className="rounded-md bg-stone-900 px-1 py-0.5 text-[9px] font-medium text-stone-500 border border-stone-800">
                              +{genre.instruments.length - 3}
                            </span>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-2.5 flex items-center justify-between pt-2 border-t border-stone-800/80 gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onTogglePlayGenre(genre.id, genre.bpm);
                            }}
                            className={`flex items-center justify-center gap-1 rounded-xl px-2 sm:px-2.5 py-1.5 text-[11px] font-semibold border transition-all cursor-pointer min-h-[32px] ${
                              isPlaying
                                ? 'bg-amber-400 text-stone-950 border-amber-400 shadow-md animate-pulse font-bold'
                                : 'bg-stone-900 text-stone-300 border-stone-700 hover:bg-stone-800 hover:text-white'
                            }`}
                          >
                            {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                            <span>{isPlaying ? (lang === 'fr' ? 'Stop' : 'Stop') : (lang === 'fr' ? 'Écouter' : 'Listen')}</span>
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectGenre(genre.id);
                            }}
                            className="flex items-center justify-center gap-1 text-[11px] font-bold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer bg-amber-500/10 hover:bg-amber-500/20 px-2 sm:px-2.5 py-1.5 rounded-xl border border-amber-500/30 min-h-[32px]"
                          >
                            <span>{lang === 'fr' ? 'Choisir' : 'Select'}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Drag & Scroll Hint Bar */}
          <div className="mt-4 flex items-center justify-center gap-3 text-xs text-stone-400">
            <div className="flex items-center gap-1.5 rounded-full bg-stone-900/80 px-3 py-1 border border-stone-800">
              <MoveHorizontal className="h-3.5 w-3.5 text-amber-400" />
              <span>{lang === 'fr' ? 'Glissez ou faites défiler la page pour faire tourner' : 'Drag or scroll to rotate the 3D wheel'}</span>
            </div>
          </div>
        </div>
      ) : (
        /* STANDARD GRID VIEW */
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {genres.map((genre) => {
            const isPlaying = playingGenre === genre.id;
            return (
              <motion.div
                key={genre.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border transition-all duration-300 ${
                  isPlaying
                    ? 'border-amber-400 bg-stone-900 shadow-xl shadow-amber-500/15 ring-1 ring-amber-400'
                    : 'border-stone-800/90 bg-stone-900/70 hover:border-stone-700 hover:bg-stone-850'
                }`}
              >
                {/* Image & Header */}
                <div className="relative h-40 w-full overflow-hidden">
                  {genre.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={genre.imageUrl}
                      alt={genre.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div className={`h-full w-full bg-gradient-to-tr ${genre.accentGradient}`} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

                  <div className="absolute top-3 left-3">
                    <span className="rounded-full bg-stone-950/80 px-2.5 py-1 text-[11px] font-mono font-bold text-amber-300 border border-stone-700">
                      {genre.bpm} BPM
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                      {genre.moodTag}
                    </span>
                    <h3 className="font-bold text-lg text-white group-hover:text-amber-300 transition-colors truncate">
                      {genre.name}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-stone-400 leading-relaxed">
                      {genre.description[lang]}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {genre.instruments.map((inst, i) => (
                        <span
                          key={i}
                          className="rounded-md bg-stone-950/60 px-2 py-0.5 text-[10px] font-medium text-stone-400 border border-stone-800"
                        >
                          {inst}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-stone-800/80 gap-2">
                    <button
                      type="button"
                      onClick={() => onTogglePlayGenre(genre.id, genre.bpm)}
                      className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold border transition-all cursor-pointer ${
                        isPlaying
                          ? 'bg-amber-400 text-stone-950 border-amber-400 shadow-md animate-pulse'
                          : 'bg-stone-800/80 text-stone-300 border-stone-700 hover:bg-stone-700 hover:text-white'
                      }`}
                    >
                      {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      <span>{isPlaying ? (lang === 'fr' ? 'Stop' : 'Stop') : (lang === 'fr' ? 'Écouter le beat' : 'Listen beat')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectGenre(genre.id)}
                      className="flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                    >
                      <span>{lang === 'fr' ? 'Créer avec ce style' : 'Use this style'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
