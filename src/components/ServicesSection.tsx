import React from 'react';
import { SERVICES } from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const featuredServices = SERVICES.slice(0, 3);
  const technicalServices = SERVICES.slice(3);

  return (
    <section id="services" className="scroll-mt-20 border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#B89A62]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wide text-[#9A7B46]">Our Services</p>
          </div>
          <h2
            className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#172B45] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Integrated Construction, Infrastructure, and Supply Capabilities.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Nine core service areas supporting individual property owners, estate developers, main
            contractors, and institutional stakeholders.
          </p>
        </div>

        {/* Asymmetric Visual Showcase for Primary Construction & Civil Disciplines */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {featuredServices.map((service, index) => (
            <article
              key={service.number}
              className={`flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-[#FAFAF8] ${
                index === 0 ? 'lg:col-span-6' : 'lg:col-span-3'
              }`}
            >
              <div className={`${index === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'} w-full overflow-hidden bg-[#F1F3F5]`}>
                <ImageWithFallback
                  src={service.imageUrl}
                  alt={service.imageAlt ?? service.title}
                  fallbackTitle={service.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-xs text-slate-500 tabular-nums">
                    {service.number} · Illustrative Reference
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold text-[#172B45]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-200 pt-4">
                  <p className="text-xs text-slate-500">{service.highlights.join(' · ')}</p>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="mt-3 text-xs font-semibold text-[#172B45] underline-offset-4 hover:underline"
                  >
                    Enquire about {service.title} →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Editorial Grid for MEP, Material Supply & Coordination Services (04 - 09) */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {technicalServices.map((service) => (
            <article
              key={service.number}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#FAFAF8] p-6"
            >
              <div>
                {service.imageUrl && (
                  <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-md bg-[#F1F3F5]">
                    <ImageWithFallback
                      src={service.imageUrl}
                      alt={service.imageAlt ?? service.title}
                      fallbackTitle={service.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <p className="font-mono text-xs text-slate-500 tabular-nums">
                  {service.number} · Service Scope
                </p>
                <h3 className="font-display mt-2 text-lg font-semibold text-[#172B45]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-xs text-slate-500">{service.highlights.join(' · ')}</p>
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="mt-3 text-xs font-semibold text-[#172B45] underline-offset-4 hover:underline"
                >
                  Request scope discussion →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
