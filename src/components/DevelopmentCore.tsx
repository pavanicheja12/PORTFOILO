import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  skillCategories,
  SkillDiscipline,
  SkillEntry,
} from '../config/skills';
import { CuratedExhibit } from '../services/github';
import { SkillsCore3D } from './SkillsCore3D';
import { SpatialFrame3D } from './SpatialFrame3D';

interface DevelopmentCoreProps {
  exhibits: CuratedExhibit[];
  reducedMotion: boolean;
  onOpenCaseStudy: (exhibit: CuratedExhibit) => void;
}

const DISCIPLINE_FILTERS: ('All' | SkillDiscipline)[] = [
  'All',
  'Design',
  'Development',
  'Creative & AI',
];

export function DevelopmentCore({
  exhibits,
  reducedMotion,
  onOpenCaseStudy,
}: DevelopmentCoreProps) {
  const [disciplineFilter, setDisciplineFilter] = useState<
    'All' | SkillDiscipline
  >('All');
  const [selectedSkillName, setSelectedSkillName] = useState<string>(
    skillCategories[0].skills[0].name,
  );

  const visibleCategories = useMemo(() => {
    if (disciplineFilter === 'All') return skillCategories;
    return skillCategories.filter((cat) => cat.discipline === disciplineFilter);
  }, [disciplineFilter]);

  const allSkills = useMemo(
    () => skillCategories.flatMap((cat) => cat.skills),
    [],
  );

  const activeSkill: SkillEntry =
    allSkills.find((s) => s.name === selectedSkillName) ?? allSkills[0];

  const activeDomainIndex =
    activeSkill.discipline === 'Design'
      ? 0
      : activeSkill.discipline === 'Development'
        ? 1
        : 2;

  const matchingExhibits = exhibits.filter((ex) =>
    activeSkill.evidenceRepos.includes(ex.config.repo),
  );

  const handleFilterChange = (filter: 'All' | SkillDiscipline) => {
    setDisciplineFilter(filter);
    const nextCats =
      filter === 'All'
        ? skillCategories
        : skillCategories.filter((c) => c.discipline === filter);
    if (nextCats.length > 0 && nextCats[0].skills.length > 0) {
      const stillVisible = nextCats.some((c) =>
        c.skills.some((s) => s.name === selectedSkillName),
      );
      if (!stillVisible) {
        setSelectedSkillName(nextCats[0].skills[0].name);
      }
    }
  };

  return (
    <section
      id="core"
      aria-labelledby="core-heading"
      className="relative z-10 mx-auto max-w-[1360px] border-t hairline-silver px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-6 border-b hairline-silver pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono-tech text-xs tracking-[0.2em] text-[#C52C3B] uppercase">
            06. Creative Capability &amp; Skills
          </p>
          <h2
            id="core-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F6F4EF] sm:text-4xl"
          >
            Design, Engineering &amp; Creative Tools
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E8E8E8]/75 sm:text-base">
            Six structured capability domains grounded strictly in project and
            coursework evidence—with no arbitrary percentages. Select any skill
            to shift the 3D capability core and inspect matching exhibits.
          </p>
        </div>

        {/* Discipline Filter Switch */}
        <div
          role="group"
          aria-label="Filter skills by discipline"
          className="flex flex-wrap gap-2"
        >
          {DISCIPLINE_FILTERS.map((filter) => {
            const active = disciplineFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => handleFilterChange(filter)}
                aria-pressed={active}
                className={`min-h-[38px] rounded-sm px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#C52C3B] text-[#F6F4EF]'
                    : 'border hairline-silver bg-[#1C1D22]/70 text-[#E8E8E8]/75 hover:text-[#F6F4EF]'
                }`}
              >
                {filter === 'All' ? 'All Disciplines' : filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* 6-Category Centralized Spatial Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((category, idx) => {
          const containsSelected = category.skills.some(
            (s) => s.name === activeSkill.name,
          );
          return (
            <SpatialFrame3D
              key={category.id}
              reducedMotion={reducedMotion}
              maxTilt={3.5}
              glowTint={containsSelected ? 'crimson' : 'silver'}
            >
              <div
                className={`smoked-glass flex h-full flex-col justify-between rounded-sm p-6 transition-colors ${
                  containsSelected ? 'border-[#C52C3B]/45' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono-tech text-[#C52C3B] uppercase">
                      {category.discipline}
                    </span>
                    <span className="font-mono-tech text-[#E8E8E8]/45">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-semibold text-[#F6F4EF]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E8E8E8]/65">
                    {category.summary}
                  </p>

                  <div className="mt-5 space-y-2">
                    {category.skills.map((skill) => {
                      const isSelected = activeSkill.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => setSelectedSkillName(skill.name)}
                          aria-pressed={isSelected}
                          className={`flex w-full items-center justify-between rounded-sm border px-3.5 py-2.5 text-left text-xs transition-colors ${
                            isSelected
                              ? 'border-[#C52C3B] bg-[#C52C3B]/18 text-[#F6F4EF]'
                              : 'hairline-silver bg-[#101114]/65 text-[#E8E8E8]/80 hover:border-[#E8E8E8]/35 hover:text-[#F6F4EF]'
                          }`}
                        >
                          <span className="font-medium">{skill.name}</span>
                          <span className="font-mono-tech text-[11px] text-[#E8E8E8]/50">
                            {skill.evidenceRepos.length > 0
                              ? `${skill.evidenceRepos.length} ${
                                  skill.evidenceRepos.length === 1
                                    ? 'film'
                                    : 'films'
                                }`
                              : 'Portfolio'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </SpatialFrame3D>
          );
        })}
      </div>

      {/* Contained 3D Core Monument + Verified Evidence Chamber */}
      <div className="smoked-glass mt-8 grid items-center gap-8 rounded-sm p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SkillsCore3D
            activeDomainIndex={activeDomainIndex}
            reducedMotion={reducedMotion}
          />
        </div>

        <div className="lg:col-span-8">
          <div className="border-b hairline-silver pb-4">
            <p className="font-mono-tech text-xs text-[#C52C3B] uppercase">
              Verified Evidence · {activeSkill.discipline} · {activeSkill.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#E8E8E8]/88">
              {activeSkill.evidenceNote}
            </p>
          </div>

          {matchingExhibits.length > 0 ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {matchingExhibits.map((exhibit) => (
                <button
                  key={exhibit.config.repo}
                  type="button"
                  onClick={() => onOpenCaseStudy(exhibit)}
                  className="group flex flex-col justify-between border hairline-silver bg-[#101114]/80 p-4 text-left transition-colors hover:border-[#C52C3B]"
                >
                  <div>
                    <p className="font-mono-tech text-[11px] text-[#E8E8E8]/55">
                      {exhibit.config.category}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-[#F6F4EF]">
                      {exhibit.config.title}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#C52C3B] group-hover:underline">
                    <span>Inspect Film Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-5 text-xs leading-relaxed text-[#E8E8E8]/65">
              This capability is evidenced through Pavani&apos;s design series,
              academic community deck, or independent coding practice listed in
              the Milestones &amp; Initiatives section below.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
