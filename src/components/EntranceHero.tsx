import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  Pause,
  Play,
  SkipForward,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { featuredProjects } from '../config/featuredProjects';
import { creatorProfile } from '../data/caseStudies';
import { CuratedExhibit } from '../services/github';
import { SpatialFrame3D } from './SpatialFrame3D';

interface EntranceHeroProps {
  exhibits: CuratedExhibit[];
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onEnterArchive: () => void;
  onExploreWork: () => void;
  onOpenCaseStudy: (exhibit: CuratedExhibit) => void;
}

const TRAILER_SCENES = featuredProjects
  .filter((p) => p.featured)
  .sort((a, b) => a.displayOrder - b.displayOrder);

const SCENE_DURATION_MS = 4800;

export function EntranceHero({
  exhibits,
  reducedMotion,
  onToggleReducedMotion,
  onEnterArchive,
  onExploreWork,
  onOpenCaseStudy,
}: EntranceHeroProps) {
  const [portraitSrc, setPortraitSrc] = useState(creatorProfile.portraitPrimary);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setIsPlaying(false);
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (!isPlaying || reducedMotion || TRAILER_SCENES.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSceneIdx((prev) => (prev + 1) % TRAILER_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, reducedMotion]);

  const handleImageError = () => {
    if (portraitSrc !== creatorProfile.portraitReference) {
      setPortraitSrc(creatorProfile.portraitReference);
    } else {
      setPortraitFailed(true);
    }
  };

  const currentScene = TRAILER_SCENES[activeSceneIdx] ?? TRAILER_SCENES[0];

  const handleOpenActiveScene = () => {
    if (!currentScene) {
      onExploreWork();
      return;
    }
    const matched = exhibits.find(
      (ex) => ex.config.repo.toLowerCase() === currentScene.repo.toLowerCase(),
    );
    if (matched) {
      onOpenCaseStudy(matched);
    } else {
      onEnterArchive();
    }
  };

  return (
    <section
      id="entrance"
      aria-labelledby="hero-heading"
      className="relative z-10 mx-auto flex min-h-[calc(100vh-64px)] max-w-[1360px] flex-col justify-between px-5 pt-8 pb-10 sm:px-8 lg:pt-12 lg:pb-12"
    >
      {/* Top Editorial Utility Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b hairline-silver pb-4 text-xs text-[#E8E8E8]/70">
        <div className="flex flex-wrap items-center gap-3 font-mono-tech">
          <span className="text-[#F6F4EF]">DESIGN. DEVELOP. DISCOVER.</span>
          <span aria-hidden="true" className="text-[#E8E8E8]/35">
            /
          </span>
          <span>Curated Portfolio Exhibition</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onEnterArchive}
            className="text-xs font-medium text-[#E8E8E8]/80 underline decoration-[#E8E8E8]/25 underline-offset-4 transition-colors hover:text-[#F6F4EF] hover:decoration-[#C52C3B] whitespace-nowrap shrink-0"
          >
            Skip to Archive
          </button>
          <span aria-hidden="true" className="text-[#E8E8E8]/25">
            |
          </span>
          <button
            type="button"
            onClick={onToggleReducedMotion}
            aria-pressed={reducedMotion}
            className="text-xs font-medium text-[#E8E8E8]/80 transition-colors hover:text-[#F6F4EF] whitespace-nowrap shrink-0"
          >
            {reducedMotion ? 'Reduced Motion: On' : 'Reduced Motion: Off'}
          </button>
        </div>
      </div>

      {/* Main Split Entrance: Intro + Netflix-style Archive Trailer beside Portrait */}
      <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Opening Film Credits + Netflix-Style Archive Trailer */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8 lg:col-span-7"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[#C52C3B] uppercase">
              01. Opening Sequence · Directed by {creatorProfile.fullName}
            </p>

            <h1
              id="hero-heading"
              className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F6F4EF] sm:text-5xl lg:text-[3.85rem] lg:leading-[1.02]"
            >
              HELLO, I&apos;M PAVANI.
            </h1>

            <p className="mt-3 font-display text-lg font-medium tracking-tight text-[#E8E8E8] sm:text-2xl">
              A DESIGN-MINDED DEVELOPER &amp; CREATIVE TECHNOLOGIST.
            </p>

            <div className="mt-5 max-w-xl space-y-2.5 text-sm leading-relaxed text-[#E8E8E8]/82 sm:text-base">
              <p>
                I explore the intersection of user experience, visual design,
                and software engineering to turn complex ideas into memorable
                digital experiences.
              </p>
              <p className="text-[#E8E8E8]/68">
                Currently exploring UI/UX design, branding, frontend
                engineering, and AI-assisted creative technology.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onEnterArchive}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm bg-[#C52C3B] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F6F4EF] uppercase transition-colors hover:bg-[#d63848] whitespace-nowrap shrink-0"
              >
                <span>ENTER THE ARCHIVE</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm border border-[#E8E8E8]/25 bg-[#1C1D22]/80 px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#E8E8E8] uppercase transition-colors hover:border-[#E8E8E8]/60 hover:text-[#F6F4EF] whitespace-nowrap shrink-0"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Netflix-Style Cinematic Showcase Trailer (Right Beside the Photo) */}
          {currentScene && (
            <div
              aria-label="Featured archive trailer"
              className="smoked-glass relative overflow-hidden rounded-sm"
            >
              {/* Widescreen Cinematic Viewport */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#101114] sm:aspect-[21/10]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentScene.repo}
                    initial={reducedMotion ? false : { opacity: 0, scale: 1.06 }}
                    animate={
                      reducedMotion
                        ? { opacity: 1 }
                        : {
                            opacity: 1,
                            scale: isPlaying ? 1.0 : 1.03,
                          }
                    }
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={{
                      opacity: { duration: reducedMotion ? 0 : 0.65 },
                      scale: {
                        duration: reducedMotion ? 0 : SCENE_DURATION_MS / 1000,
                        ease: 'linear',
                      },
                    }}
                    className="absolute inset-0"
                  >
                    <img
                      src={currentScene.artwork}
                      alt={currentScene.artworkAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover contrast-[1.08]"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Netflix-Inspired Cinematic Gradient Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(16,17,20,0.94) 0%, rgba(16,17,20,0.62) 48%, rgba(16,17,20,0.28) 100%), linear-gradient(180deg, rgba(16,17,20,0.35) 0%, transparent 35%, rgba(16,17,20,0.95) 100%)',
                  }}
                />

                {/* Top Trailer Bar */}
                <div className="absolute inset-x-4 top-3.5 flex items-center justify-between gap-4 text-[11px] sm:inset-x-5">
                  <div className="flex items-center gap-2 font-mono-tech">
                    <span className="font-semibold tracking-[0.16em] text-[#C52C3B] uppercase">
                      Archive Trailer
                    </span>
                    <span aria-hidden="true" className="text-[#E8E8E8]/35">
                      ·
                    </span>
                    <span className="text-[#E8E8E8]/80">
                      {String(activeSceneIdx + 1).padStart(2, '0')} /{' '}
                      {String(TRAILER_SCENES.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((prev) => !prev)}
                      aria-label={
                        isPlaying ? 'Pause archive trailer' : 'Play archive trailer'
                      }
                      className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#E8E8E8]/20 bg-[#101114]/75 text-[#F6F4EF] transition-colors hover:border-[#C52C3B]"
                    >
                      {isPlaying ? (
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSceneIdx(
                          (prev) => (prev + 1) % TRAILER_SCENES.length,
                        )
                      }
                      aria-label="Next trailer exhibit"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[#E8E8E8]/20 bg-[#101114]/75 text-[#F6F4EF] transition-colors hover:border-[#C52C3B]"
                    >
                      <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Bottom Title & Watch Action Overlay */}
                <div className="absolute inset-x-4 bottom-4 flex flex-col justify-between gap-3 sm:inset-x-5 sm:flex-row sm:items-end">
                  <div className="max-w-md">
                    <p className="font-mono-tech text-[11px] text-[#E8E8E8]/70">
                      {currentScene.category} · {currentScene.fallbackLanguage}
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-[#F6F4EF] sm:text-2xl">
                      {currentScene.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#E8E8E8]/80">
                      {currentScene.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleOpenActiveScene}
                    className="inline-flex min-h-[38px] items-center gap-2 self-start rounded-sm bg-[#F6F4EF] px-4 py-2 text-xs font-semibold tracking-wider text-[#101114] uppercase transition-colors hover:bg-white sm:self-end whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    <span>Open Case Study</span>
                  </button>
                </div>

                {/* Bottom Progress Scrubber Bar */}
                <div className="absolute inset-x-0 bottom-0 grid h-[3px] grid-cols-4 gap-px bg-[#101114]/80">
                  {TRAILER_SCENES.map((scene, idx) => {
                    const isCurrent = idx === activeSceneIdx;
                    const isPast = idx < activeSceneIdx;
                    return (
                      <div
                        key={scene.repo}
                        className="relative h-full overflow-hidden bg-[#E8E8E8]/20"
                      >
                        {isPast && <div className="h-full w-full bg-[#C52C3B]" />}
                        {isCurrent && (
                          <motion.div
                            key={`${scene.repo}-${isPlaying ? 'play' : 'pause'}`}
                            initial={{ scaleX: 0 }}
                            animate={{
                              scaleX: isPlaying && !reducedMotion ? 1 : 0.35,
                            }}
                            transition={{
                              duration:
                                isPlaying && !reducedMotion
                                  ? SCENE_DURATION_MS / 1000
                                  : 0.2,
                              ease: 'linear',
                            }}
                            style={{ transformOrigin: 'left' }}
                            className="h-full w-full bg-[#C52C3B]"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Chapter Selection Strip */}
              <div className="grid grid-cols-2 divide-x divide-[#E8E8E8]/10 border-t hairline-silver bg-[#101114]/90 sm:grid-cols-4">
                {TRAILER_SCENES.map((scene, idx) => {
                  const active = idx === activeSceneIdx;
                  return (
                    <button
                      key={scene.repo}
                      type="button"
                      onClick={() => setActiveSceneIdx(idx)}
                      aria-pressed={active}
                      className={`px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'bg-[#1C1D22] text-[#F6F4EF]'
                          : 'text-[#E8E8E8]/60 hover:bg-[#1C1D22]/50 hover:text-[#E8E8E8]'
                      }`}
                    >
                      <span className="block font-mono-tech text-[10px] text-[#C52C3B]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-medium">
                        {scene.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>

        {/* Right Column: Pavani's Real Portrait Showcase */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.75,
            delay: reducedMotion ? 0 : 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="flex flex-col lg:col-span-5"
        >
          <SpatialFrame3D
            reducedMotion={reducedMotion}
            maxTilt={4.5}
            glowTint="crimson"
            className="h-full w-full"
          >
            <div className="smoked-glass group relative flex h-full w-full flex-col overflow-hidden rounded-sm p-3 sm:p-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-6 w-6 border-t-2 border-l-2 border-[#C52C3B]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 h-6 w-6 border-r-2 border-b-2 border-[#E8E8E8]/45"
              />

              <div className="relative aspect-[3/4] w-full flex-1 overflow-hidden border border-[#E8E8E8]/12 bg-[#15161B] lg:aspect-auto lg:min-h-[540px]">
                {!portraitFailed ? (
                  <img
                    src={portraitSrc}
                    alt="Portrait of Pavani Cheja in a dark blazer and white shirt"
                    referrerPolicy="no-referrer"
                    onError={handleImageError}
                    className={`h-full w-full object-cover object-[50%_18%] ${
                      reducedMotion
                        ? ''
                        : 'transition-transform duration-700 ease-out group-hover:scale-[1.02]'
                    }`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1C1D22] to-[#101114] p-8 text-center">
                    <Compass
                      className="mb-3 h-8 w-8 text-[#C52C3B]"
                      aria-hidden="true"
                    />
                    <p className="font-display text-lg font-semibold text-[#F6F4EF]">
                      {creatorProfile.fullName}
                    </p>
                    <p className="mt-1 text-xs text-[#E8E8E8]/65">
                      UI/UX Designer + Developer
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#101114]/92 via-[#101114]/45 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-3 text-xs text-[#E8E8E8]/90">
                    <span className="font-medium text-[#F6F4EF]">
                      {creatorProfile.fullName}
                    </span>
                    <span className="font-mono-tech text-[#E8E8E8]/75">
                      CSE (AI &amp; ML) · 2028
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SpatialFrame3D>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-10 flex items-center justify-between border-t hairline-silver pt-5 text-xs text-[#E8E8E8]/60">
        <button
          type="button"
          onClick={onEnterArchive}
          className="inline-flex items-center gap-2 transition-colors hover:text-[#F6F4EF]"
        >
          <ArrowDown className="h-3.5 w-3.5 text-[#C52C3B]" aria-hidden="true" />
          <span>Scroll to enter the curated exhibition wing</span>
        </button>

        <span className="hidden font-mono-tech text-[#E8E8E8]/50 sm:inline">
          Selected Works · 2025–2026
        </span>
      </div>
    </section>
  );
}
