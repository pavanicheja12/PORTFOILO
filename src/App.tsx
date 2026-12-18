/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ConnectionPoint } from './components/ConnectionPoint';
import { CreativeProcess } from './components/CreativeProcess';
import { DesignLab } from './components/DesignLab';
import { DevelopmentCore } from './components/DevelopmentCore';
import { EntranceHero } from './components/EntranceHero';
import { ExperienceSection } from './components/ExperienceSection';
import { IdentityChamber } from './components/IdentityChamber';
import { Navbar } from './components/Navbar';
import { ProjectArchive } from './components/ProjectArchive';
import {
  ArchiveFetchResult,
  CuratedExhibit,
  fetchCuratedExhibits,
} from './services/github';
import { ArchiveChamber } from './types';

const CHAMBER_ORDER: ArchiveChamber[] = [
  'entrance',
  'identity',
  'archive',
  'process',
  'lab',
  'core',
  'experience',
  'contact',
];

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  );
}

export default function App() {
  const [activeChamber, setActiveChamber] =
    useState<ArchiveChamber>('entrance');
  const [reducedMotion, setReducedMotion] = useState<boolean>(
    getInitialReducedMotion,
  );
  const [archiveState, setArchiveState] = useState<ArchiveFetchResult | null>(
    null,
  );
  const [loadingArchive, setLoadingArchive] = useState<boolean>(true);
  const [selectedExhibit, setSelectedExhibit] =
    useState<CuratedExhibit | null>(null);

  const loadArchive = useCallback(async (forceRefresh = false) => {
    setLoadingArchive(true);
    const result = await fetchCuratedExhibits(forceRefresh);
    setArchiveState(result);
    setLoadingArchive(false);
    return result;
  }, []);

  useEffect(() => {
    loadArchive(false);
  }, [loadArchive]);

  // Sync URL hash for deep-linkable case studies (#/archive/<repo>)
  useEffect(() => {
    if (!archiveState) return;
    const syncFromHash = () => {
      const hash = window.location.hash;
      const match = hash.match(/^#\/archive\/(.+)$/);
      if (match) {
        const targetRepo = decodeURIComponent(match[1]).toLowerCase();
        const found = archiveState.exhibits.find(
          (ex) => ex.config.repo.toLowerCase() === targetRepo,
        );
        setSelectedExhibit(found ?? null);
      } else {
        setSelectedExhibit(null);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [archiveState]);

  // Observe visible section for active nav highlight
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as ArchiveChamber;
          if (CHAMBER_ORDER.includes(id)) {
            setActiveChamber(id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    );

    CHAMBER_ORDER.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navigateToChamber = useCallback(
    (chamber: ArchiveChamber) => {
      setActiveChamber(chamber);
      const el = document.getElementById(chamber);
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [reducedMotion],
  );

  const handleOpenCaseStudy = useCallback((exhibit: CuratedExhibit) => {
    setSelectedExhibit(exhibit);
    const encoded = encodeURIComponent(exhibit.config.repo);
    if (window.location.hash !== `#/archive/${encoded}`) {
      window.history.pushState(null, '', `#/archive/${encoded}`);
    }
  }, []);

  const handleCloseCaseStudy = useCallback(() => {
    setSelectedExhibit(null);
    if (window.location.hash.startsWith('#/archive/')) {
      window.history.pushState(null, '', '#archive');
    }
  }, []);

  const handleExploreWork = useCallback(() => {
    if (archiveState && archiveState.exhibits.length > 0) {
      handleOpenCaseStudy(archiveState.exhibits[0]);
    } else {
      navigateToChamber('archive');
    }
  }, [archiveState, handleOpenCaseStudy, navigateToChamber]);

  return (
    <div
      className={`relative min-h-screen bg-[#101114] text-[#E8E8E8] ${
        reducedMotion ? 'reduced-motion' : ''
      }`}
    >
      {/* Calm, static architectural museum atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 architectural-grid"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 78% 14%, rgba(197, 44, 59, 0.09), transparent 65%), radial-gradient(ellipse 55% 45% at 18% 8%, rgba(232, 232, 232, 0.04), transparent 60%), #101114',
        }}
      />

      <a
        href="#archive"
        onClick={(e) => {
          e.preventDefault();
          navigateToChamber('archive');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-[#C52C3B] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#F6F4EF]"
      >
        Skip to Selected Films
      </a>

      <Navbar activeChamber={activeChamber} onNavigate={navigateToChamber} />

      <main className="relative z-10">
        <EntranceHero
          exhibits={archiveState?.exhibits ?? []}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
          onEnterArchive={() => navigateToChamber('archive')}
          onExploreWork={handleExploreWork}
          onOpenCaseStudy={handleOpenCaseStudy}
        />

        <IdentityChamber reducedMotion={reducedMotion} />

        <ProjectArchive
          archiveState={archiveState}
          loading={loadingArchive}
          reducedMotion={reducedMotion}
          onRefresh={() => {
            void loadArchive(true);
          }}
          onOpenCaseStudy={handleOpenCaseStudy}
        />

        <CreativeProcess reducedMotion={reducedMotion} />

        <DesignLab />

        <DevelopmentCore
          exhibits={archiveState?.exhibits ?? []}
          reducedMotion={reducedMotion}
          onOpenCaseStudy={handleOpenCaseStudy}
        />

        <ExperienceSection reducedMotion={reducedMotion} />

        <ConnectionPoint />
      </main>

      {selectedExhibit && (
        <CaseStudyModal
          exhibit={selectedExhibit}
          allExhibits={archiveState?.exhibits ?? []}
          reducedMotion={reducedMotion}
          onClose={handleCloseCaseStudy}
          onSelectExhibit={handleOpenCaseStudy}
        />
      )}
    </div>
  );
}
