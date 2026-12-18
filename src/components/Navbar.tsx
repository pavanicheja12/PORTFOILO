import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { ArchiveChamber } from '../types';

interface NavbarProps {
  activeChamber: ArchiveChamber;
  onNavigate: (chamber: ArchiveChamber) => void;
}

const NAV_LINKS: { id: ArchiveChamber; label: string }[] = [
  { id: 'identity', label: 'Story' },
  { id: 'archive', label: 'Films' },
  { id: 'process', label: 'Process' },
  { id: 'core', label: 'Skills' },
  { id: 'experience', label: 'Journey' },
];

export function Navbar({ activeChamber, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (chamber: ArchiveChamber) => {
    setMobileOpen(false);
    onNavigate(chamber);
  };

  return (
    <header className="sticky top-0 z-40 border-b hairline-silver bg-[#101114]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#entrance"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('entrance');
          }}
          className="font-display text-sm font-semibold tracking-[0.14em] text-[#F6F4EF] transition-colors hover:text-white whitespace-nowrap shrink-0"
        >
          THE DIGITAL ARCHIVE
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeChamber === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#F6F4EF]'
                    : 'text-[#E8E8E8]/70 hover:text-[#F6F4EF]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C52C3B] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden rounded-sm bg-[#C52C3B] px-4 py-2 text-xs font-medium tracking-wider text-[#F6F4EF] uppercase transition-colors hover:bg-[#d63848] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Connect
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-archive-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border hairline-silver text-[#E8E8E8] transition-colors hover:bg-[#1C1D22] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-archive-nav"
          aria-label="Mobile navigation"
          className="border-t hairline-silver bg-[#101114]/98 px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {(
              [
                { id: 'entrance', label: 'Opening Sequence' },
                { id: 'identity', label: 'Story' },
                { id: 'archive', label: 'Films & Projects' },
                { id: 'process', label: 'Creative Process' },
                { id: 'lab', label: 'Design Lab' },
                { id: 'core', label: 'Skills & Core' },
                { id: 'experience', label: 'Experience & Journey' },
                { id: 'contact', label: 'Contact' },
              ] as { id: ArchiveChamber; label: string }[]
            ).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`rounded-sm px-3 py-2.5 text-sm font-medium ${
                  activeChamber === item.id
                    ? 'bg-[#1C1D22] text-[#F6F4EF]'
                    : 'text-[#E8E8E8]/80 hover:bg-[#1C1D22]/60'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
