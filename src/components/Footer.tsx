import React from 'react';
import { COMPANY_INFO, SERVICES } from '../data/companyData';
import { buildWhatsAppUrl } from '../utils/enquiry';
import { PWAInstallButton } from './PWAInstallButton';

export const Footer: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    COMPANY_INFO.phoneDisplay,
    'Hello MEGA EJ CONSTRUCTION, I would like to discuss a construction or material supply enquiry.'
  );

  return (
    <footer className="bg-[#172B45] text-[#FAFAF8]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Company Identity */}
          <div className="lg:col-span-4">
            <p className="font-display text-lg font-semibold tracking-tight text-white">
              {COMPANY_INFO.name}
            </p>
            <p className="mt-2 text-xs font-medium text-[#E4CFA3]">
              {COMPANY_INFO.positioning}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Nigerian construction, residential estate development, road infrastructure, drainage
              works, MEP services, and building-material supply led by {COMPANY_INFO.founder}.
            </p>
            <div className="mt-5">
              <PWAInstallButton variant="compact" />
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-[#E4CFA3]">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#about" className="hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#transformation" className="hover:text-white">
                  Site Transformation
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white">
                  Project Portfolio
                </a>
              </li>
              <li>
                <a href="#abia-opportunities" className="hover:text-white">
                  Abia State Outlook
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white">
                  Project Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#E4CFA3]">Core Services</h3>
            <ul className="mt-4 space-y-2 text-xs text-slate-300">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.number}>
                  <a href="#services" className="hover:text-white">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#E4CFA3]">Direct Contact</h3>
            <div className="mt-4 space-y-2.5 text-sm text-slate-300">
              <p className="font-semibold text-white">{COMPANY_INFO.founder}</p>
              <p>
                <a
                  href={`tel:${COMPANY_INFO.phoneInternational}`}
                  className="font-mono hover:text-white tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${COMPANY_INFO.email}`} className="break-all hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md border border-[#E4CFA3]/40 px-3.5 py-2 text-xs font-semibold text-[#E4CFA3] hover:bg-white/10"
                >
                  Message on WhatsApp →
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>
            Illustrative visuals are clearly labeled and replaceable with verified site photography.
          </p>
        </div>
      </div>
    </footer>
  );
};
