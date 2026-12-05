import React, { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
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
    label: '03 · Completed Duplex',
    title: 'Finished Semi-Luxury Residential Development',
    caption: 'Illustrative concept visual · Completed semi-luxury residential elevation and paved compound',
    imageUrl: PHOTO_ASSETS.afterDuplex,
  },
  {
    id: 'before',
    label: '01 · Raw Site',
    title: 'Initial Plot Clearing & Boundary Survey',
    caption: 'Illustrative concept visual · Cleared Nigerian laterite plot with boundary pegs prior to excavation',
    imageUrl: PHOTO_ASSETS.beforeSite,
  },
  {
    id: 'during',
    label: '02 · Active Build',
    title: 'Structural Concrete Frame & Blockwork',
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

    if (!autoAdvance || prefersReduced) {
      return;
    }

    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % HERO_STAGES.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [autoAdvance]);

  const activeStage = HERO_STAGES[stageIndex];

  return (
    <section id="top" className="border-b border-slate-200 bg-[#FAFAF8]">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Carrier */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#B89A62]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-wide text-slate-600">
                  MEGA EJ CONSTRUCTION · Construction, Infrastructure &amp; Property Development
                </p>
              </div>

              <h1
                className="font-display mt-4 font-semibold tracking-tight text-[#172B45]"
                style={{
                  fontSize: 'clamp(2.125rem, 3.8vw, 3.375rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                Building Infrastructure.{' '}
                <span className="italic font-medium text-[#2A4260]">
                  Developing Possibilities.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
                From residential developments to infrastructure and construction support, MEGA EJ
                CONSTRUCTION brings experience, transparency, and strong professional relationships
                to projects that shape communities.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onDiscussProject}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#172B45] px-5 py-3 text-sm font-semibold text-[#FAFAF8] transition-colors hover:bg-[#102035] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B45]"
                >
                  Discuss Your Project
                  <ArrowRight className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExploreProjects}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#172B45]/25 bg-white px-5 py-3 text-sm font-semibold text-[#172B45] transition-colors hover:border-[#172B45] hover:bg-[#F1F3F5] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B45]"
                >
                  Explore Our Projects
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-slate-200 pt-5">
              <p className="max-w-md text-sm leading-relaxed text-slate-600">
                {COMPANY_INFO.supportingMessage}
              </p>
              <PWAInstallButton variant="compact" />
            </div>
          </div>

          {/* Right Media Carrier: Interactive Construction Sequence */}
          <div className="flex flex-col lg:col-span-6">
            <div className="relative flex-1 overflow-hidden rounded-lg border border-slate-200 bg-[#F1F3F5] min-h-[260px] sm:min-h-[340px] lg:min-h-[380px]">
              {HERO_STAGES.map((stage, idx) => (
                <div
                  key={stage.id}
                  aria-hidden={idx !== stageIndex}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === stageIndex ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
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

              {/* Measured Bottom Contrast Scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#172B45]/90 via-[#172B45]/55 to-transparent p-5 pt-16 text-[#FAFAF8]">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#E4CFA3] tabular-nums">
                      {activeStage.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                      {activeStage.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-200/90">
                      {activeStage.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stage Sequence Controls */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 bg-white p-1.5">
              <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Hero construction sequence stages">
                {HERO_STAGES.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === stageIndex}
                    onClick={() => {
                      setStageIndex(idx);
                      setAutoAdvance(false);
                    }}
                    className={`rounded px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      idx === stageIndex
                        ? 'bg-[#172B45] text-[#FAFAF8]'
                        : 'text-slate-600 hover:bg-[#F1F3F5] hover:text-[#172B45]'
                    }`}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setAutoAdvance((prev) => !prev)}
                aria-label={autoAdvance ? 'Pause hero image sequence' : 'Play hero image sequence'}
                className="inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-[#F1F3F5] hover:text-[#172B45] whitespace-nowrap shrink-0"
              >
                {autoAdvance ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Auto
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Corporate Foundation Strip Below Split */}
        <div className="mt-12 grid grid-cols-1 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500">Founder &amp; Principal</p>
            <p className="mt-1.5 font-display text-lg font-semibold text-[#172B45]">
              {COMPANY_INFO.founder}
            </p>
            <p className="mt-1 text-xs text-slate-600">Hands-on project leadership</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Founder Industry Experience</p>
            <p className="mt-1.5 font-display text-lg font-semibold text-[#172B45] tabular-nums">
              Approx. 20–23 Years
            </p>
            <p className="mt-1 text-xs text-slate-600">Subject to final confirmation</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Company Registration History</p>
            <p className="mt-1.5 font-display text-lg font-semibold text-[#172B45] tabular-nums">
              Approx. 15 Years
            </p>
            <p className="mt-1 text-xs text-slate-600">Subject to verification</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Direct Enquiry Desk</p>
            <p className="mt-1.5 font-mono text-base font-semibold text-[#172B45] tabular-nums">
              {COMPANY_INFO.phoneDisplay}
            </p>
            <p className="mt-1 text-xs text-slate-600">Phone, WhatsApp &amp; Email</p>
          </div>
        </div>
      </div>
    </section>
  );
};
