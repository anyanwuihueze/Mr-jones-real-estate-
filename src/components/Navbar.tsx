import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { PWAInstallButton } from './PWAInstallButton';

interface NavbarProps {
  onDiscussProject: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#development-partnerships', label: 'Partnerships' },
  { href: '#abia-opportunities', label: 'Opportunities' },
  { href: '#gallery', label: 'Gallery' },
];

export const Navbar: React.FC<NavbarProps> = ({ onDiscussProject }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileNavClick = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#101D2B] text-white shadow-lg shadow-black/10">
      <div className="hidden border-b border-white/10 bg-[#0B1520] sm:block">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2 lg:px-10">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/55">
            Construction · Infrastructure · Property Development
          </p>
          <a
            href={`tel:${COMPANY_INFO.phoneInternational}`}
            className="flex items-center gap-2 text-xs text-[#D5BD91] transition-colors hover:text-white"
          >
            <Phone className="h-3 w-3" />
            {COMPANY_INFO.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-5 px-4 py-4 sm:px-6 lg:px-10">
        <a
          href="#top"
          aria-label="MEGA EJ Construction home"
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="flex h-11 w-11 items-center justify-center border border-[#C5A875] font-display text-lg font-bold tracking-tighter text-[#D9C49B] transition-colors group-hover:bg-[#C5A875] group-hover:text-[#101D2B]">
            ME
          </span>
          <span className="flex flex-col">
            <span className="font-display text-base font-semibold tracking-[0.13em] text-white sm:text-lg">
              MEGA EJ
            </span>
            <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.31em] text-[#C5A875]">
              Construction
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 xl:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-xs font-medium tracking-wide text-white/70 transition-colors hover:text-[#D9C49B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onDiscussProject}
            className="hidden min-h-11 items-center gap-3 border border-[#C5A875] bg-[#C5A875] px-5 text-xs font-semibold tracking-wide text-[#101D2B] transition-all hover:bg-transparent hover:text-[#D9C49B] sm:inline-flex"
          >
            Discuss Your Project
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#C5A875] hover:text-[#D9C49B] xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/10 bg-[#101D2B] px-4 py-5 xl:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link, index) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleMobileNavClick(link.href)}
                className="flex min-h-12 items-center justify-between border-b border-white/10 px-2 text-left text-sm text-white/80 transition-colors hover:text-[#D9C49B]"
              >
                <span>{link.label}</span>
                <span className="font-mono text-[10px] text-[#C5A875]">
                  0{index + 1}
                </span>
              </button>
            ))}
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDiscussProject();
              }}
              className="flex min-h-12 flex-1 items-center justify-center gap-2 bg-[#C5A875] px-4 text-sm font-semibold text-[#101D2B]"
            >
              Discuss Your Project
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <PWAInstallButton variant="compact" />
          </div>
        </div>
      )}
    </header>
  );
};
