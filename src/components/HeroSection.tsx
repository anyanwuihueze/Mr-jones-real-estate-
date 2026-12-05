import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Pause, Play, Phone } from 'lucide-react';
import { COMPANY_INFO, PHOTO_ASSETS } from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';
import { PWAInstallButton } from './PWAInstallButton';

interface HeroSectionProps {
  onDiscussProject: () => void;
  onExploreProjects: () => void;
}

const HERO_STAGES = [
  {
    id: 'completed',
    label: '03 / COMPLETED DEVELOPMENT',
    title: 'Residential Development',
    caption: 'Illustrative concept visual · Completed semi-luxury residential elevation and paved compound',
    imageUrl: PHOTO_ASSETS.afterDuplex,
  },
  {
    id: 'before',
    label: '01 / PROJECT PREPARATION',
    title: 'Site Preparation & Planning',
    caption: 'Illustrative concept visual · Cleared Nigerian laterite plot with boundary pegs prior to excavation',
    imageUrl: PHOTO_ASSETS.beforeSite,
  },
  {
    id: 'during',
    label: '02 / CONSTRUCTION',
    title: 'Structural Development',
    caption: 'Illustrative concept visual · Reinforced concrete slab formwork, columns, and sandcrete walls',
    imageUrl: PHOTO_ASSETS.duringFrame,
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onDiscussProject,
  onExploreProjects,
}) => {
  const [stageIndex, setStageIndex] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!autoAdvance || prefersReduced) return;

    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % HERO_STAGES.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [autoAdvance]);

  const activeStage = HERO_STAGES[stageIndex];

  return (
    <section id="top" className="relative overflow-hidden bg-[#101D2B] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-[#D9C49B]" />
        <div className="absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full border border-[#D9C49B]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-4 pb-10 pt-12 sm:px-6 sm:pb-14 sm:pt-16 lg:px-10 lg:pb-16 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#C5A875]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D9C49B]">
                MEGA EJ CONSTRUCTION
              </p>
            </div>

            <h1
              className="mt-7 font-display text-[clamp(2.8rem,5.5vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.045em] text-white"
              style={{ textWrap: 'balance' }}
            >
              Building
              <br />
              Infrastructure.
              <br />
              <span className="italic text-[#D9C49B]">
                Developing
                <br />
                Possibilities.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              From residential developments to infrastructure and construction
              support, MEGA EJ CONSTRUCTION brings experience, transparency,
              and strong professional relationships to projects that shape
              communities.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onDiscussProject}
                className="inline-flex min-h-12 items-center gap-3 bg-[#C5A875] px-6 py-3 text-sm font-semibold text-[#101D2B] transition-all hover:bg-[#D9C49B]"
              >
                Discuss Your Project
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex min-h-12 items-center gap-2 border border-white/25 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-[#D9C49B] hover:text-[#D9C49B]"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${COMPANY_INFO.phoneInternational}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-white/70 transition-colors hover:text-[#D9C49B]"
              >
                <Phone className="h-4 w-4 text-[#C5A875]" />
                {COMPANY_INFO.phoneDisplay}
              </a>
              <span className="h-4 w-px bg-white/20" />
              <PWAInstallButton variant="compact" />
            </div>

            <div className="mt-12 border-t border-white/15 pt-6">
              <p className="max-w-md text-xs leading-6 text-white/45">
                {COMPANY_INFO.supportingMessage}
              </p>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-7">
            <div className="relative min-h-[340px] overflow-hidden border border-white/10 bg-[#172B3D] sm:min-h-[470px] lg:min-h-[590px]">
              {HERO_STAGES.map((stage, idx) => (
                <div
                  key={stage.id}
                  aria-hidden={idx !== stageIndex}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === stageIndex
                      ? 'z-10 opacity-100'
                      : 'pointer-events-none z-0 opacity-0'
                  }`}
                >
                  <ImageWithFallback
                    src={stage.imageUrl}
                    alt={stage.title}
                    fallbackTitle={stage.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}

              <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#101D2B]/95 via-[#101D2B]/10 to-transparent" />

              <div className="absolute left-5 top-5 z-30 border border-white/25 bg-[#101D2B]/65 px-3 py-2 backdrop-blur-sm sm:left-7 sm:top-7">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D9C49B]">
                  Built around possibility
                </p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 z-30 p-5 sm:p-8">
                <div className="flex items-end justify-between gap-4">
                  <div className="max-w-lg">
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#D9C49B]">
                      {activeStage.label}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-medium text-white sm:text-3xl">
                      {activeStage.title}
                    </h2>
                    <p className="mt-2 text-[10px] leading-5 text-white/65 sm:text-xs">
                      {activeStage.caption}
                    </p>
                  </div>
                  <span className="hidden font-display text-5xl font-light text-white/35 sm:block">
                    0{stageIndex + 1}
                  </span>
                </div>
              </div>

              <div className="absolute right-5 top-5 z-30 flex gap-1.5 sm:right-7 sm:top-7">
                {HERO_STAGES.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    aria-label={`Show ${stage.title}`}
                    aria-pressed={idx === stageIndex}
                    onClick={() => {
                      setStageIndex(idx);
                      setAutoAdvance(false);
                    }}
                    className={`h-1.5 transition-all ${
                      idx === stageIndex
                        ? 'w-9 bg-[#D9C49B]'
                        : 'w-4 bg-white/45 hover:bg-white'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border border-t-0 border-white/10 bg-[#142638] px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                {HERO_STAGES.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setStageIndex(idx);
                      setAutoAdvance(false);
                    }}
                    className={`px-2 py-1.5 text-[9px] font-medium uppercase tracking-wider transition-colors sm:text-[10px] ${
                      idx === stageIndex
                        ? 'text-[#D9C49B]'
                        : 'text-white/45 hover:text-white'
                    }`}
                  >
                    {stage.label.split(' / ')[0]}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setAutoAdvance((prev) => !prev)}
                aria-label={autoAdvance ? 'Pause image sequence' : 'Play image sequence'}
                className="inline-flex items-center gap-2 px-2 py-1.5 text-[10px] text-white/60 transition-colors hover:text-[#D9C49B]"
              >
                {autoAdvance ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Play
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45">
              Founder & Principal
            </p>
            <p className="mt-2 font-display text-lg font-medium text-white">
              {COMPANY_INFO.founder}
            </p>
            <p className="mt-1 text-xs text-white/45">
              Hands-on project leadership
            </p>
          </div>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45">
              Founder Industry Experience
            </p>
            <p className="mt-2 font-display text-lg font-medium text-[#D9C49B]">
              {COMPANY_INFO.founderExperience}
            </p>
            <p className="mt-1 text-xs text-white/45">
              Subject to final confirmation
            </p>
          </div>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45">
              Company Registration History
            </p>
            <p className="mt-2 font-display text-lg font-medium text-[#D9C49B]">
              {COMPANY_INFO.registrationHistory}
            </p>
            <p className="mt-1 text-xs text-white/45">
              Subject to verification
            </p>
          </div>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/45">
              Direct Enquiry Desk
            </p>
            <a
              href={`tel:${COMPANY_INFO.phoneInternational}`}
              className="mt-2 inline-block font-mono text-lg font-semibold text-white transition-colors hover:text-[#D9C49B]"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>
            <p className="mt-1 text-xs text-white/45">
              Phone, WhatsApp & Email
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
