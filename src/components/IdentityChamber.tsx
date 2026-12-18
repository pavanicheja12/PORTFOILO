import { motion } from 'framer-motion';
import { creatorProfile } from '../data/caseStudies';
import { SpatialFrame3D } from './SpatialFrame3D';

interface IdentityChamberProps {
  reducedMotion: boolean;
}

export function IdentityChamber({ reducedMotion }: IdentityChamberProps) {
  return (
    <section
      id="identity"
      aria-labelledby="identity-heading"
      className="relative z-10 mx-auto max-w-[1360px] border-t hairline-silver px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Narrative & Academic Foundation */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between lg:col-span-6"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-[0.2em] text-[#C52C3B] uppercase">
              02. The Story Behind the Creator
            </p>
            <h2
              id="identity-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F6F4EF] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
            >
              Technology gives me the logic. Design gives me the expression.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#E8E8E8]/80 sm:text-base">
              <p>
                I&apos;m {creatorProfile.fullName}, a B.Tech Computer Science
                student specializing in Artificial Intelligence &amp; Machine
                Learning at Narasaraopet Engineering College. I learn best by
                building—turning abstract concepts into tangible digital
                experiences.
              </p>
              <p>
                My work lives where UI/UX design, graphic composition, branding,
                and software engineering meet. Whether structuring a 12-route
                tailoring interface, designing an AI visual poster series, or
                building a distributed job scheduler console, I aim to make
                every interaction feel clear, human, and deliberate.
              </p>
            </div>
          </div>

          {/* Verified Academic Foundation 3D Spatial Card */}
          <SpatialFrame3D
            reducedMotion={reducedMotion}
            maxTilt={4}
            glowTint="crimson"
            className="mt-10"
          >
            <div className="smoked-glass rounded-sm p-6 sm:p-7">
              <p className="font-mono-tech text-xs tracking-wider text-[#C52C3B] uppercase">
                Academic Foundation
              </p>
              <h3 className="mt-2.5 font-display text-lg font-semibold text-[#F6F4EF] sm:text-xl">
                {creatorProfile.education.degree}
              </h3>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#E8E8E8]/70">
                <span>{creatorProfile.education.institution}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tech">
                  Expected Graduation {creatorProfile.education.graduationYear}
                </span>
                <span aria-hidden="true">·</span>
                <span>{creatorProfile.location}</span>
              </div>
            </div>
          </SpatialFrame3D>
        </motion.div>

        {/* Right Column: Creative Approach & Interests */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reducedMotion ? 0 : 0.55,
            delay: reducedMotion ? 0 : 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="flex flex-col justify-between gap-10 lg:col-span-6"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-wider text-[#E8E8E8]/60 uppercase">
              Design Philosophy &amp; Creative Approach
            </p>

            <div className="mt-5 space-y-3">
              {creatorProfile.approachSteps.map((step) => (
                <SpatialFrame3D
                  key={step.index}
                  reducedMotion={reducedMotion}
                  maxTilt={3}
                  glowTint="silver"
                >
                  <div className="smoked-glass grid gap-2 rounded-sm px-5 py-4 sm:grid-cols-12 sm:items-baseline">
                    <span className="font-mono-tech text-xs text-[#C52C3B] sm:col-span-2">
                      {step.index}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[#F6F4EF] sm:col-span-4">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#E8E8E8]/75 sm:col-span-6">
                      {step.detail}
                    </p>
                  </div>
                </SpatialFrame3D>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono-tech text-xs tracking-wider text-[#E8E8E8]/60 uppercase">
              Professional &amp; Creative Focus
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {creatorProfile.interests.map((interest) => (
                <li
                  key={interest}
                  className="border hairline-silver bg-[#1C1D22]/55 px-4 py-3 text-sm text-[#E8E8E8]/85"
                >
                  {interest}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-[#E8E8E8]/60">
              Currently open to frontend engineering and UI/UX product design
              internship opportunities where I can contribute, learn alongside
              an engineering team, and build thoughtful software.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
