import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { SpatialFrame3D } from './SpatialFrame3D';

interface CreativeProcessProps {
  reducedMotion: boolean;
}

interface ProcessScene {
  index: string;
  stage: string;
  headline: string;
  narrative: string;
  artifactNote: string;
  focusQuestion: string;
}

const PROCESS_SCENES: ProcessScene[] = [
  {
    index: '01',
    stage: 'RESEARCH',
    headline: 'Listen to the domain before opening a canvas.',
    narrative:
      'Every project begins by studying real constraints—whether how local tailors coordinate fittings, how students fall behind silently, or how dermatology tools must separate education from diagnosis.',
    artifactNote: 'Domain notes, user contexts, and honest scope boundaries.',
    focusQuestion: 'What problem actually needs solving here?',
  },
  {
    index: '02',
    stage: 'THINK',
    headline: 'Distill complexity into a clear thesis.',
    narrative:
      'Before choosing colors or components, I organize the core information hierarchy so every screen answers one primary question without competing clutter.',
    artifactNote: 'Information architecture, route maps, and constraint checklists.',
    focusQuestion: 'What should feel effortless on the first visit?',
  },
  {
    index: '03',
    stage: 'EXPLORE',
    headline: 'Test visual directions and narrative mood.',
    narrative:
      'I experiment with typographic rhythm, dark/light contrast, graphic layout grids, and spatial metaphors until the interface carries a distinct personality.',
    artifactNote: 'Moodboards, typographic specimens, and material studies.',
    focusQuestion: 'What visual world makes this subject memorable?',
  },
  {
    index: '04',
    stage: 'DESIGN',
    headline: 'Shape the choreography of screens and states.',
    narrative:
      'From onboarding consent flows to multi-route booking states and data tables, I design every empty, loading, error, and interactive state deliberately.',
    artifactNote: 'Component systems, accessible contrast, and interaction flows.',
    focusQuestion: 'Does every state guide the user calmly forward?',
  },
  {
    index: '05',
    stage: 'BUILD',
    headline: 'Bring the concept alive directly in code.',
    narrative:
      'I translate design decisions into typed React components, Express or Spring Boot APIs, PostgreSQL/Supabase schemas, and smooth Framer Motion or Three.js transitions.',
    artifactNote: 'Production TypeScript, API integration, and responsive markup.',
    focusQuestion: 'Does the code preserve the craft of the design?',
  },
  {
    index: '06',
    stage: 'REFINE',
    headline: 'Critique spacing, pacing, and edge cases.',
    narrative:
      'I review real breakpoints, keyboard focus order, reduced-motion behavior, and visual restraint—trimming anything decorative that slows comprehension.',
    artifactNote: 'Accessibility passes, layout audits, and micro-interaction timing.',
    focusQuestion: 'What can be removed so the essential stands taller?',
  },
  {
    index: '07',
    stage: 'REVEAL',
    headline: 'Present the work as a coherent story.',
    narrative:
      'A finished prototype is documented honestly—stating its real scope, architecture, and lessons learned so every viewer understands how and why it was built.',
    artifactNote: 'Case studies, curated GitHub documentation, and open source.',
    focusQuestion: 'What story does the completed work leave behind?',
  },
];

export function CreativeProcess({ reducedMotion }: CreativeProcessProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_SCENES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? PROCESS_SCENES.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PROCESS_SCENES.length);
  };

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative z-10 mx-auto max-w-[1360px] border-t hairline-silver px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-6 border-b hairline-silver pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono-tech text-xs tracking-[0.2em] text-[#C52C3B] uppercase">
            04. My Creative Process
          </p>
          <h2
            id="process-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F6F4EF] sm:text-4xl"
          >
            From First Question to Final Cut
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E8E8E8]/75 sm:text-base">
            Every design and engineering project follows a seven-act creative
            arc—moving intentionally from domain understanding to working
            software.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous process stage"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border hairline-silver bg-[#1C1D22]/80 text-[#E8E8E8] transition-colors hover:border-[#C52C3B] hover:text-[#F6F4EF]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="px-2 font-mono-tech text-xs text-[#E8E8E8]/70">
            {current.index} / 0{PROCESS_SCENES.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next process stage"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border hairline-silver bg-[#1C1D22]/80 text-[#E8E8E8] transition-colors hover:border-[#C52C3B] hover:text-[#F6F4EF]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Seven-Act Interactive Sequence Selector */}
      <div
        role="tablist"
        aria-label="Creative process stages"
        className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
      >
        {PROCESS_SCENES.map((scene, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={scene.stage}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden rounded-sm border px-3.5 py-3 text-left transition-colors ${
                active
                  ? 'border-[#C52C3B] bg-[#1C1D22]'
                  : 'hairline-silver bg-[#101114]/70 hover:border-[#E8E8E8]/35'
              }`}
            >
              <span className="block font-mono-tech text-[10px] text-[#C52C3B]">
                {scene.index}
              </span>
              <span
                className={`mt-1 block font-display text-xs font-semibold tracking-wider uppercase ${
                  active
                    ? 'text-[#F6F4EF]'
                    : 'text-[#E8E8E8]/65 group-hover:text-[#F6F4EF]'
                }`}
              >
                {scene.stage}
              </span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] bg-[#C52C3B] transition-transform duration-300 origin-left ${
                  active ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Cinematic Stage View */}
      <SpatialFrame3D
        reducedMotion={reducedMotion}
        maxTilt={2.5}
        glowTint="crimson"
        className="mt-8"
      >
        <div className="smoked-glass relative overflow-hidden rounded-sm p-6 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.stage}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <p className="font-mono-tech text-xs tracking-[0.2em] text-[#C52C3B] uppercase">
                  Act {current.index} · {current.stage}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F6F4EF] sm:text-3xl">
                  {current.headline}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E8E8E8]/85 sm:text-base">
                  {current.narrative}
                </p>
              </div>

              <div className="space-y-4 border-t hairline-silver pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div>
                  <p className="font-mono-tech text-[11px] text-[#E8E8E8]/55 uppercase">
                    Guiding Question
                  </p>
                  <p className="mt-1.5 font-display text-base font-medium text-[#F6F4EF]">
                    &ldquo;{current.focusQuestion}&rdquo;
                  </p>
                </div>

                <div className="border-t hairline-silver pt-4">
                  <p className="font-mono-tech text-[11px] text-[#E8E8E8]/55 uppercase">
                    Tangible Output
                  </p>
                  <p className="mt-1.5 text-sm text-[#E8E8E8]/80">
                    {current.artifactNote}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </SpatialFrame3D>
    </section>
  );
}
