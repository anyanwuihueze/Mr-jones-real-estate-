import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  onDiscussProject: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#abia-opportunities', label: 'Abia State' },
  { href: '#gallery', label: 'Gallery' },
];

export const Navbar: React.FC<NavbarProps> = ({ onDiscussProject }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-[#FAFAF8]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-base font-semibold tracking-tight text-[#172B45] whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172B45]"
        >
          MEGA EJ CONSTRUCTION
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#172B45] hover:underline hover:decoration-[#B89A62] hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172B45]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action on desktop, menu button on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDiscussProject}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#172B45] px-4 py-2 text-xs font-semibold text-[#FAFAF8] transition-colors hover:bg-[#102035] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B45]"
          >
            Discuss Your Project
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-[#172B45] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-[#FAFAF8] px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleMobileNavClick(link.href)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-left text-sm font-medium text-[#172B45] hover:bg-[#F1F3F5]"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDiscussProject();
              }}
              className="flex-1 rounded-md bg-[#172B45] px-4 py-2.5 text-sm font-semibold text-[#FAFAF8] whitespace-nowrap"
            >
              Discuss Your Project
            </button>
            <PWAInstallButton variant="compact" />
          </div>
        </div>
      )}
    </header>
  );
};
