import React from 'react';
import { DIFFERENTIATORS } from '../data/companyData';

export const WhyChooseSection: React.FC = () => {
  return (
    <section id="why-us" className="scroll-mt-20 border-b border-slate-200 bg-[#172B45] py-16 text-[#FAFAF8] lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#E4CFA3]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wide text-[#E4CFA3]">
              Why Clients Choose MEGA EJ CONSTRUCTION
            </p>
          </div>
          <h2
            className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Practical Execution Backed by Transparency and Industry Relationships.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-200/90">
            Serious property and civil works require dependable coordination, honest communication,
            and realistic financial awareness rather than inflated promises.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {DIFFERENTIATORS.map((item) => (
            <article
              key={item.number}
              className="flex flex-col justify-between rounded-lg border border-white/15 bg-white/[0.04] p-6 sm:p-7"
            >
              <div>
                <span className="font-mono text-xs text-[#E4CFA3] tabular-nums">{item.number}</span>
                <h3 className="font-display mt-2 text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-100">
                  {item.summary}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
