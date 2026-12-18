import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FileEdit,
  X,
} from 'lucide-react';
import { useEffect, useRef } from 'react';
import { caseStudiesByRepo } from '../data/caseStudies';
import { CuratedExhibit } from '../services/github';

interface CaseStudyModalProps {
  exhibit: CuratedExhibit;
  allExhibits: CuratedExhibit[];
  reducedMotion: boolean;
  onClose: () => void;
  onSelectExhibit: (exhibit: CuratedExhibit) => void;
}

export function CaseStudyModal({
  exhibit,
  allExhibits,
  reducedMotion,
  onClose,
  onSelectExhibit,
}: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const study = caseStudiesByRepo[exhibit.config.repo];

  const currentIdx = allExhibits.findIndex(
    (item) => item.config.repo === exhibit.config.repo,
  );
  const prevExhibit =
    currentIdx > 0 ? allExhibits[currentIdx - 1] : null;
  const nextExhibit =
    currentIdx >= 0 && currentIdx < allExhibits.length - 1
      ? allExhibits[currentIdx + 1]
      : null;

  useEffect(() => {
    closeBtnRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [exhibit.config.repo]);

  if (!study) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#101114]/96 backdrop-blur-md"
    >
      {/* Top Case Study Navigation Rail */}
      <div className="border-b hairline-silver bg-[#101114]/95 px-5 py-3.5 sm:px-8">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-[#E8E8E8]/75">
            <span className="font-mono-tech text-[#C52C3B]">
              {study.exhibitCode}
            </span>
            <span aria-hidden="true">/</span>
            <span className="truncate font-medium text-[#F6F4EF]">
              {exhibit.config.title}
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border hairline-silver bg-[#1C1D22] px-4 py-1.5 text-xs font-medium text-[#F6F4EF] transition-colors hover:border-[#C52C3B] whitespace-nowrap shrink-0"
          >
            <span>Return to Archive</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable Monograph Body */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto px-5 py-10 sm:px-8 lg:py-14">
        <motion.article
          key={exhibit.config.repo}
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[1040px]"
        >
          {/* Editorial Monograph Header */}
          <header className="border-b hairline-silver pb-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#E8E8E8]/65">
              <span className="font-mono-tech text-[#C52C3B]">
                {study.filmNumber} · {study.exhibitCode}
              </span>
              <span aria-hidden="true">·</span>
              <span>{exhibit.config.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tech">{exhibit.name}</span>
            </div>

            <h1
              id="case-study-title"
              className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F6F4EF] sm:text-5xl"
            >
              {exhibit.config.title}
            </h1>
            <p className="mt-3 text-lg text-[#E8E8E8]/85">
              {exhibit.config.subtitle}
            </p>
            <p className="mt-2 font-mono-tech text-xs text-[#E8E8E8]/70">
              My Role: {study.role}
            </p>

            <p className="mt-4 rounded-sm border hairline-silver bg-[#1C1D22]/75 px-4 py-3 text-xs leading-relaxed text-[#E8E8E8]/75">
              <strong className="font-medium text-[#F6F4EF]">
                Verified Scope:{' '}
              </strong>
              {study.scopeNotice}
            </p>
          </header>

          {/* Artwork Frame */}
          <figure className="mt-8 overflow-hidden rounded-sm border hairline-silver bg-[#15161B]">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src={exhibit.config.artwork}
                alt={exhibit.config.artworkAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="border-t hairline-silver px-5 py-3 font-mono-tech text-xs text-[#E8E8E8]/60">
              Fig. {study.exhibitCode} — Exhibition visual representing{' '}
              {exhibit.config.title} ({exhibit.config.verifiedStack.join(', ')})
            </figcaption>
          </figure>

          {/* 10-Part Structured Case Study Grid */}
          <div className="mt-12 space-y-10">
            {/* 01 & 02 */}
            <div className="grid gap-8 border-b hairline-silver pb-10 md:grid-cols-2">
              <section>
                <h2 className="font-mono-tech text-xs tracking-wider text-[#C52C3B] uppercase">
                  01. Project Overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E8E8]/85 sm:text-base">
                  {study.overview}
                </p>
              </section>

              <section>
                <h2 className="font-mono-tech text-xs tracking-wider text-[#C52C3B] uppercase">
                  02. Problem or Opportunity
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E8E8]/85 sm:text-base">
                  {study.problemOrOpportunity}
                </p>
              </section>
            </div>

            {/* 03 & 04 */}
            <div className="grid gap-8 border-b hairline-silver pb-10 md:grid-cols-2">
              <section>
                <h2 className="font-mono-tech text-xs tracking-wider text-[#C52C3B] uppercase">
                  03. Intended Users
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#E8E8E8]/85 sm:text-base">
                  {study.intendedUsers.map((userGroup) => (
                    <li key={userGroup} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C52C3B]"
                      />
                      <span>{userGroup}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-mono-tech text-xs tracking-wider text-[#C52C3B] uppercase">
                  04. Design Approach
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E8E8]/85 sm:text-base">
                  {study.designApproach}
                </p>
              </section>
            </div>

            {/* 05 & 06 */}
            <div className="grid gap-8 border-b hairline-silver pb-10 md:grid-cols-2">
              <section>
                <h2 className="font-mono-tech text-xs tracking-wider text-[#C52C3B] uppercase">
                  05. Important Features
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#E8E8E8]/85 sm:text-base">
                  {study.importantFeatures.map((feat) => (
                    <li key={feat} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#E8E8E8]/60"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-mono-tech text-xs tracking-wider text-[#C52C3B] uppercase">
                  06. Technology and Implementation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E8E8]/85 sm:text-base">
                  {study.technologyAndImplementation}
                </p>
                <div className="mt-4 border-t hairline-silver pt-3 font-mono-tech text-xs text-[#E8E8E8]/70">
                  Stack: {exhibit.config.verifiedStack.join(' · ')}
                </div>
              </section>
            </div>

            {/* 07 & 08 */}
            <div className="grid gap-8 border-b hairline-silver pb-10 md:grid-cols-2">
              <section>
                <h2 className="font-mono-tech text-xs tracking-wider text-[#C52C3B] uppercase">
                  07. Visual Exploration
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E8E8]/85 sm:text-base">
                  {study.visualExploration}
                </p>
              </section>

              <section>
                <h2 className="font-mono-tech text-xs tracking-wider text-[#C52C3B] uppercase">
                  08. Challenges and Learning
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E8E8]/85 sm:text-base">
                  {study.challengesAndLearning}
                </p>
              </section>
            </div>

            {/* 09. Outcome (Verified + Explicit Editable Placeholder) */}
            <section className="border-b hairline-silver pb-10">
              <h2 className="font-mono-tech text-xs tracking-wider text-[#C52C3B] uppercase">
                09. Outcome &amp; Verification
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E8E8E8]/90 sm:text-base">
                {study.outcome.verifiedStatus}
              </p>
              {study.outcome.isEditablePlaceholder && (
                <div className="mt-4 flex items-start gap-3 rounded-sm border border-dashed border-[#E8E8E8]/25 bg-[#1C1D22]/60 px-4 py-3 text-xs leading-relaxed text-[#E8E8E8]/70">
                  <FileEdit
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E8E8E8]/55"
                    aria-hidden="true"
                  />
                  <span>{study.outcome.placeholderNote}</span>
                </div>
              )}
            </section>

            {/* 10. GitHub & Live Demo Links */}
            <section className="flex flex-wrap items-center justify-between gap-6 pb-4">
              <div>
                <h2 className="font-mono-tech text-xs tracking-wider text-[#C52C3B] uppercase">
                  10. Source &amp; Live Access
                </h2>
                <p className="mt-2 text-xs text-[#E8E8E8]/65">
                  {exhibit.liveDemoUrl
                    ? 'Source repository and verified live deployment available below.'
                    : 'Public source repository available on GitHub. No live deployment URL is configured for this prototype.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={exhibit.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#F6F4EF] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#101114] uppercase transition-colors hover:bg-white whitespace-nowrap shrink-0"
                >
                  <span>Open GitHub Repository</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {exhibit.liveDemoUrl && (
                  <a
                    href={exhibit.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#C52C3B] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F6F4EF] uppercase transition-colors hover:bg-[#d63848] whitespace-nowrap shrink-0"
                  >
                    <span>Launch Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </section>
          </div>

          {/* Exhibit Pagination */}
          <nav
            aria-label="Navigate between case studies"
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t hairline-silver pt-8"
          >
            {prevExhibit ? (
              <button
                type="button"
                onClick={() => onSelectExhibit(prevExhibit)}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#E8E8E8]/80 transition-colors hover:text-[#F6F4EF]"
              >
                <ArrowLeft className="h-4 w-4 text-[#C52C3B]" aria-hidden="true" />
                <span>Previous: {prevExhibit.config.title}</span>
              </button>
            ) : (
              <span />
            )}

            {nextExhibit && (
              <button
                type="button"
                onClick={() => onSelectExhibit(nextExhibit)}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#E8E8E8]/80 transition-colors hover:text-[#F6F4EF]"
              >
                <span>Next: {nextExhibit.config.title}</span>
                <ArrowRight className="h-4 w-4 text-[#C52C3B]" aria-hidden="true" />
              </button>
            )}
          </nav>
        </motion.article>
      </div>
    </div>
  );
}
