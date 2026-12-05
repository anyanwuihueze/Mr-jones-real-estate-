import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-20 border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="border-b border-slate-200 pb-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#B89A62]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wide text-[#9A7B46]">
                About {COMPANY_INFO.name}
              </p>
            </div>
            <h2
              className="font-display mt-3 text-3xl font-semibold tracking-tight text-[#172B45] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Experience That Connects Vision to Execution.
            </h2>
            <p className="mt-4 text-sm font-medium tracking-wide text-slate-600">
              {COMPANY_INFO.positioning}
            </p>
          </div>
        </div>

        {/* Editorial Leadership & Corporate Story Spread */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <figure className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#B89A62]/45 bg-[#FAFAF8] p-2 shadow-sm">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-md bg-[#F1F3F5]">
                <ImageWithFallback
                  src={COMPANY_INFO.portraitUrl}
                  alt="Emebradu Jones, Founder and Principal of MEGA EJ CONSTRUCTION"
                  fallbackTitle={COMPANY_INFO.founder}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-b border-slate-200 pb-3">
              <div>
                <p className="font-display text-lg font-semibold text-[#172B45]">
                  {COMPANY_INFO.founder}
                </p>
                <p className="text-xs font-medium text-[#9A7B46]">
                  Founder &amp; Principal · {COMPANY_INFO.name}
                </p>
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                20–23 Yrs Exp.
              </span>
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-slate-700">
              <p>
                {COMPANY_INFO.name} is a Nigerian construction and development company engaged in
                building construction, residential development, road infrastructure, drainage works,
                and building-material supply.
              </p>
              <p>
                Led by <strong className="font-semibold text-[#172B45]">Emebradu Jones</strong>,
                whose construction industry experience spans approximately 20–23 years, the company
                draws on practical industry knowledge and professional relationships to support
                construction projects.
              </p>
              <p>
                Our approach emphasizes transparency, timely delivery, professional coordination,
                and practical solutions to construction challenges.
              </p>
            </div>

            {/* Honest Separation of Founder Experience vs Company Registration History */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-7 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-5">
                <p className="text-xs font-medium text-slate-500">
                  Founder&apos;s Construction Industry Experience
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#172B45] tabular-nums">
                  Approx. 20–23 Years
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Personal field, subcontracting, and project coordination experience by Emebradu
                  Jones (subject to final confirmation).
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-5">
                <p className="text-xs font-medium text-slate-500">
                  Company Registration History
                </p>
                <p className="mt-1.5 font-display text-xl font-semibold text-[#172B45] tabular-nums">
                  Approx. 15 Years
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Corporate registration standing kept distinct from the founder&apos;s prior
                  individual industry track record (subject to verification).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
