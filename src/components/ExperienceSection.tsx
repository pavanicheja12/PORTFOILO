import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import {
  availabilityStatus,
  ExperienceItem,
  experienceTimeline,
} from '../config/experience';
import { SpatialFrame3D } from './SpatialFrame3D';

interface ExperienceSectionProps {
  reducedMotion: boolean;
}

type ExperienceFilter =
  | 'All'
  | ExperienceItem['category'];

const FILTERS: ExperienceFilter[] = [
  'All',
  'Education',
  'Activity & Hackathon',
  'Creative Project',
  'Academic Project',
];

export function ExperienceSection({ reducedMotion }: ExperienceSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<ExperienceFilter>('All');

  const items = useMemo(() => {
    if (selectedFilter === 'All') return experienceTimeline;
    return experienceTimeline.filter((item) => item.category === selectedFilter);
  }, [selectedFilter]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative z-10 mx-auto max-w-[1360px] border-t hairline-silver px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-6 border-b hairline-silver pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono-tech text-xs tracking-[0.2em] text-[#C52C3B] uppercase">
            07. Experience, Education &amp; Activities
          </p>
          <h2
            id="experience-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F6F4EF] sm:text-4xl"
          >
            Milestones &amp; Creative Initiatives
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E8E8E8]/75 sm:text-base">
            Verified academic background, hackathon participation, creative
            design series, and ongoing technical practice—without exaggerated
            titles or fabricated metrics.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter experience and activities"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                aria-pressed={active}
                className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#C52C3B] text-[#F6F4EF]'
                    : 'border hairline-silver bg-[#1C1D22]/70 text-[#E8E8E8]/75 hover:text-[#F6F4EF]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability & Internship Status Strip */}
      <div className="mt-8 border hairline-silver bg-[#1C1D22]/70 px-5 py-4 text-xs leading-relaxed text-[#E8E8E8]/85 sm:flex sm:items-center sm:justify-between">
        <span>
          <strong className="font-medium text-[#F6F4EF]">
            Current Availability:{' '}
          </strong>
          {availabilityStatus.openTo}
        </span>
        <span className="mt-2 block font-mono-tech text-[11px] text-[#E8E8E8]/55 sm:mt-0">
          Verified Record · Narasaraopet Engineering College
        </span>
      </div>

      {/* Timeline Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {items.map((item, idx) => (
          <SpatialFrame3D
            key={item.id}
            reducedMotion={reducedMotion}
            maxTilt={3}
            glowTint={idx === 0 ? 'crimson' : 'silver'}
          >
            <motion.article
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="smoked-glass flex h-full flex-col justify-between rounded-sm p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#E8E8E8]/60">
                  <span className="font-mono-tech text-[#C52C3B]">
                    {item.timeframe}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-[#F6F4EF]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#E8E8E8]/70">
                  {item.organizationOrContext}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#E8E8E8]/80">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 border-t hairline-silver pt-4 font-mono-tech text-[11px] text-[#E8E8E8]/65">
                {item.tags.join('  /  ')}
              </div>
            </motion.article>
          </SpatialFrame3D>
        ))}
      </div>
    </section>
  );
}
