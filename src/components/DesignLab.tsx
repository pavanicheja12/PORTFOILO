import { SlidersHorizontal, Sparkles } from 'lucide-react';
import { useState } from 'react';

type LabExperiment = 'typography' | 'lighting' | 'architecture';

interface FlowStage {
  step: string;
  phase: string;
  exampleProject: string;
  uiDecision: string;
  outcomeGoal: string;
}

const FLOW_BLUEPRINTS: FlowStage[] = [
  {
    step: '01',
    phase: 'Discovery & Onboarding',
    exampleProject: 'Suit Yourself / SKINVERSE',
    uiDecision:
      'Replace dense questionnaires with progressive multi-step guidance and clear visual context.',
    outcomeGoal: 'Reduce initial hesitation and make the first choice obvious.',
  },
  {
    step: '02',
    phase: 'Verification & Trust',
    exampleProject: 'SKINVERSE Consent Gate',
    uiDecision:
      'Surface explicit consent checkboxes and medical boundary notices directly at the point of image upload.',
    outcomeGoal: 'Keep AI-assisted workflows transparent and ethically grounded.',
  },
  {
    step: '03',
    phase: 'Operational Clarity',
    exampleProject: 'StudentPath / Job Scheduler',
    uiDecision:
      'Group tabular telemetry, filters, and retry/intervention actions without decorative visual noise.',
    outcomeGoal: 'Support fast, calm human decision-making under complex state.',
  },
];

export function DesignLab() {
  const [activeTab, setActiveTab] = useState<LabExperiment>('typography');
  const [typeScale, setTypeScale] = useState<number>(40);
  const [tracking, setTracking] = useState<number>(-0.02);
  const [rimAngle, setRimAngle] = useState<number>(135);
  const [glassOpacity, setGlassOpacity] = useState<number>(78);
  const [activeFlowIndex, setActiveFlowIndex] = useState<number>(0);

  const selectedFlow = FLOW_BLUEPRINTS[activeFlowIndex];

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="relative z-10 mx-auto max-w-[1360px] border-t hairline-silver px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-6 border-b hairline-silver pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono-tech text-xs tracking-[0.2em] text-[#C52C3B] uppercase">
            05. Design Lab
          </p>
          <h2
            id="lab-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F6F4EF] sm:text-4xl"
          >
            Interactive Interface Experiments
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#E8E8E8]/75 sm:text-base">
            An experimental studio space examining typography, smoked-glass
            materiality, and information flow—the building blocks behind my
            UI/UX prototypes.
          </p>
        </div>

        {/* Lab Instrument Tabs */}
        <div
          role="tablist"
          aria-label="Design Lab experiments"
          className="flex flex-wrap gap-2"
        >
          {(
            [
              { id: 'typography', label: '01. Typography Specimen' },
              { id: 'lighting', label: '02. Material & Lighting' },
              { id: 'architecture', label: '03. UX Flow Blueprint' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#C52C3B] text-[#F6F4EF]'
                    : 'border hairline-silver bg-[#1C1D22]/70 text-[#E8E8E8]/75 hover:text-[#F6F4EF]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Lab Stage */}
      <div className="smoked-glass mt-10 rounded-sm p-6 sm:p-8 lg:p-10">
        {activeTab === 'typography' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-4">
              <div className="flex items-center gap-2 text-xs text-[#E8E8E8]/70">
                <SlidersHorizontal
                  className="h-4 w-4 text-[#C52C3B]"
                  aria-hidden="true"
                />
                <span className="font-mono-tech uppercase">
                  Optical Specimen Controls
                </span>
              </div>

              <div>
                <div className="flex justify-between text-xs text-[#E8E8E8]/75">
                  <label htmlFor="lab-type-scale">Display Scale</label>
                  <span className="font-mono-tech">{typeScale}px</span>
                </div>
                <input
                  id="lab-type-scale"
                  type="range"
                  min={28}
                  max={56}
                  step={1}
                  value={typeScale}
                  onChange={(e) => setTypeScale(Number(e.target.value))}
                  className="mt-2 w-full accent-[#C52C3B]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-[#E8E8E8]/75">
                  <label htmlFor="lab-type-tracking">Letter Tracking</label>
                  <span className="font-mono-tech">
                    {tracking.toFixed(3)}em
                  </span>
                </div>
                <input
                  id="lab-type-tracking"
                  type="range"
                  min={-0.04}
                  max={0.08}
                  step={0.005}
                  value={tracking}
                  onChange={(e) => setTracking(Number(e.target.value))}
                  className="mt-2 w-full accent-[#C52C3B]"
                />
              </div>

              <div className="border-t hairline-silver pt-4 text-xs leading-relaxed text-[#E8E8E8]/65">
                Dark-surface editorial typography pairs tight display tracking
                with warm ivory ink (<span className="font-mono-tech">#F6F4EF</span>) on obsidian (
                <span className="font-mono-tech">#101114</span>) to maintain comfortable contrast without glare.
              </div>
            </div>

            <div className="flex flex-col justify-between border hairline-silver bg-[#101114]/90 p-6 sm:p-8 lg:col-span-8">
              <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#E8E8E8]/55">
                <span>Space Grotesk / Inter / JetBrains Mono</span>
                <span>WCAG AA Contrast Verified</span>
              </div>

              <p
                style={{
                  fontSize: `${typeScale}px`,
                  letterSpacing: `${tracking}em`,
                }}
                className="my-8 font-display leading-[1.08] font-bold text-[#F6F4EF]"
              >
                Clarity precedes ornament.
              </p>

              <p className="max-w-xl text-sm leading-relaxed text-[#E8E8E8]/75">
                Every interface decision begins by structuring hierarchy,
                spacing, and reading rhythm so complex workflows feel calm and
                intentional.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'lighting' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-4">
              <div className="flex items-center gap-2 text-xs text-[#E8E8E8]/70">
                <Sparkles
                  className="h-4 w-4 text-[#C52C3B]"
                  aria-hidden="true"
                />
                <span className="font-mono-tech uppercase">
                  Surface &amp; Rim Lighting
                </span>
              </div>

              <div>
                <div className="flex justify-between text-xs text-[#E8E8E8]/75">
                  <label htmlFor="lab-rim-angle">Crimson Rim Angle</label>
                  <span className="font-mono-tech">{rimAngle}°</span>
                </div>
                <input
                  id="lab-rim-angle"
                  type="range"
                  min={0}
                  max={360}
                  step={5}
                  value={rimAngle}
                  onChange={(e) => setRimAngle(Number(e.target.value))}
                  className="mt-2 w-full accent-[#C52C3B]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-[#E8E8E8]/75">
                  <label htmlFor="lab-glass-opacity">Smoked Glass Density</label>
                  <span className="font-mono-tech">{glassOpacity}%</span>
                </div>
                <input
                  id="lab-glass-opacity"
                  type="range"
                  min={45}
                  max={96}
                  step={1}
                  value={glassOpacity}
                  onChange={(e) => setGlassOpacity(Number(e.target.value))}
                  className="mt-2 w-full accent-[#C52C3B]"
                />
              </div>

              <p className="border-t hairline-silver pt-4 text-xs leading-relaxed text-[#E8E8E8]/65">
                Instead of heavy shadows or glowing neon borders, controlled
                directional rim light separates obsidian and graphite layers.
              </p>
            </div>

            <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden border hairline-silver bg-[#101114] p-8 lg:col-span-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `linear-gradient(${rimAngle}deg, rgba(197,44,59,0.28) 0%, rgba(232,232,232,0.06) 35%, rgba(16,17,20,0.95) 75%)`,
                }}
              />
              <div
                className="relative z-10 w-full max-w-md rounded-sm border hairline-silver p-6"
                style={{
                  backgroundColor: `rgba(28, 29, 34, ${glassOpacity / 100})`,
                }}
              >
                <p className="font-mono-tech text-xs text-[#C52C3B]">
                  MATERIAL STUDY · GRAPHITE / SMOKED GLASS
                </p>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#F6F4EF]">
                  Architectural Surface Depth
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#E8E8E8]/75">
                  Directional specular edge highlights frame content without
                  competing with foreground typography.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'architecture' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              {FLOW_BLUEPRINTS.map((stage, idx) => {
                const selected = idx === activeFlowIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveFlowIndex(idx)}
                    aria-pressed={selected}
                    className={`w-full rounded-sm border p-4 text-left transition-colors ${
                      selected
                        ? 'border-[#C52C3B] bg-[#101114]'
                        : 'hairline-silver bg-[#101114]/45 hover:border-[#E8E8E8]/35'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono-tech text-[#C52C3B]">
                        Pattern {stage.step}
                      </span>
                      <span className="text-[#E8E8E8]/55">
                        {stage.exampleProject}
                      </span>
                    </div>
                    <p className="mt-1.5 font-display text-base font-semibold text-[#F6F4EF]">
                      {stage.phase}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between border hairline-silver bg-[#101114]/90 p-6 sm:p-8 lg:col-span-7">
              <div>
                <p className="font-mono-tech text-xs text-[#C52C3B]">
                  Flow Study {selectedFlow.step} · {selectedFlow.exampleProject}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#F6F4EF]">
                  {selectedFlow.phase}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#E8E8E8]/85 sm:text-base">
                  {selectedFlow.uiDecision}
                </p>
              </div>

              <div className="mt-8 border-t hairline-silver pt-4">
                <p className="text-xs text-[#E8E8E8]/55">Design Intent</p>
                <p className="mt-1 text-sm font-medium text-[#F6F4EF]">
                  {selectedFlow.outcomeGoal}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
