import React from 'react';
import {
  ArrowRight,
  Building2,
  Handshake,
  Landmark,
  Users,
  HardHat,
} from 'lucide-react';

interface DevelopmentPartnershipsSectionProps {
  onEnquire: () => void;
}

const OPPORTUNITIES = [
  {
    icon: Building2,
    number: '01',
    title: 'Landowners',
    description:
      'Explore development arrangements for suitable land, including residential, commercial and mixed-use concepts.',
  },
  {
    icon: Landmark,
    number: '02',
    title: 'Investors',
    description:
      'Discuss potential property and infrastructure development opportunities, subject to feasibility and due diligence.',
  },
  {
    icon: Handshake,
    number: '03',
    title: 'Property Developers',
    description:
      'Connect with a construction partner for building delivery, estate development and related project requirements.',
  },
  {
    icon: HardHat,
    number: '04',
    title: 'Main Contractors',
    description:
      'Discuss subcontracting, specialist work packages, site support and suitable construction engagements.',
  },
  {
    icon: Users,
    number: '05',
    title: 'Organisations',
    description:
      'Explore credible collaboration opportunities involving civil works, building projects and infrastructure delivery.',
  },
];

export const DevelopmentPartnershipsSection: React.FC<
  DevelopmentPartnershipsSectionProps
> = ({ onEnquire }) => {
  return (
    <section
      id="development-partnerships"
      className="scroll-mt-20 border-y border-white/10 bg-[#101D2B] py-16 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-7 bg-[#C5A875]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C49B]">
                Development &amp; Investment Partnerships
              </p>
            </div>

            <h2
              className="font-display mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Good projects begin with the right people at the table.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
              MEGA EJ CONSTRUCTION welcomes conversations with landowners,
              investors, developers, contractors and organisations interested
              in exploring viable construction and development opportunities.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
              Every opportunity is considered on its own merits, with scope,
              responsibilities, commercial terms and feasibility discussed
              before any commitment is made.
            </p>

            <button
              type="button"
              onClick={onEnquire}
              className="mt-8 inline-flex items-center gap-3 rounded-sm bg-[#C5A875] px-6 py-3.5 text-sm font-semibold text-[#101D2B] transition hover:bg-[#D8C49B] focus:outline-none focus:ring-2 focus:ring-[#D8C49B] focus:ring-offset-2 focus:ring-offset-[#101D2B]"
            >
              Discuss a Partnership
              <ArrowRight size={17} aria-hidden="true" />
            </button>

            <span className="mt-5 text-xs text-slate-500">
              Open to suitable proposals and qualified discussions.
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {OPPORTUNITIES.map((item, index) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className={`rounded-sm border border-white/10 bg-white/[0.035] p-5 transition hover:border-[#C5A875]/50 hover:bg-white/[0.06] ${
                    index === 4 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <Icon
                      size={22}
                      strokeWidth={1.5}
                      className="text-[#C5A875]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-slate-500">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-5">
          <p className="text-xs leading-relaxed text-slate-500">
            Partnership discussions are invitations to explore opportunities,
            not representations of existing agreements, secured funding,
            guaranteed returns or awarded contracts.
          </p>
        </div>
      </div>
    </section>
  );
};
