import React, { useEffect, useState } from 'react';
import { Phone, Mail, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/companyData';
import { ImageWithFallback } from './ImageWithFallback';
import {
  buildWhatsAppUrl,
  formatEnquiryWhatsAppSummary,
  validateEnquiryInput,
  type EnquiryInput,
} from '../utils/enquiry';

interface ContactSectionProps {
  preselectedTopic?: string;
}

const PROJECT_TYPES = [
  ...SERVICES.map((s) => s.title),
  'Abia State Project / Collaboration Enquiry',
  'Subcontracting Engagement',
  'Financing-Related Discussion',
  'Development & Investment Partnership',
];

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedTopic }) => {
  const [form, setForm] = useState<EnquiryInput>({
    fullName: '',
    phone: '',
    email: '',
    projectLocation: '',
    projectType: PROJECT_TYPES[0],
    description: '',
    budget: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId: string;
    whatsappHref: string;
    mailtoHref: string;
    savedOffline?: boolean;
  } | null>(null);

  useEffect(() => {
    if (!preselectedTopic) return;
    if (preselectedTopic === 'Abia State') {
      setForm((prev) => ({
        ...prev,
        projectLocation: prev.projectLocation || 'Abia State (Umuahia / Aba / Bende)',
        projectType: 'Abia State Project / Collaboration Enquiry',
      }));
    } else {
      const matched = PROJECT_TYPES.find((t) => t === preselectedTopic);
      setForm((prev) => ({
        ...prev,
        projectType: matched ?? prev.projectType,
        description:
          prev.description || `Enquiry regarding: ${preselectedTopic}.`,
      }));
    }
  }, [preselectedTopic]);

  const directWhatsAppUrl = buildWhatsAppUrl(
    COMPANY_INFO.phoneDisplay,
    'Hello MEGA EJ CONSTRUCTION (Emebradu Jones), I would like to discuss a construction / development project.'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError('');

    const validation = validateEnquiryInput(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError(data.message || 'Unable to submit your enquiry right now.');
        }
        return;
      }

      const summary = formatEnquiryWhatsAppSummary(form, data.referenceId);
      setSubmittedResult({
        referenceId: data.referenceId,
        whatsappHref: buildWhatsAppUrl(COMPANY_INFO.phoneDisplay, summary),
        mailtoHref: `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
          `Project Enquiry (${data.referenceId}) — ${form.projectType}`
        )}&body=${encodeURIComponent(summary)}`,
      });
    } catch {
      // Offline / PWA fallback: save locally and provide immediate WhatsApp/Email handoff
      const localRef = `MEJ-OFFLINE-${Date.now().toString().slice(-4)}`;
      try {
        const queued = JSON.parse(localStorage.getItem('mega_ej_offline_enquiries') || '[]');
        queued.push({ ...form, referenceId: localRef, savedAt: new Date().toISOString() });
        localStorage.setItem('mega_ej_offline_enquiries', JSON.stringify(queued));
      } catch {
        // Ignore storage quota errors
      }
      const summary = formatEnquiryWhatsAppSummary(form, localRef);
      setSubmittedResult({
        referenceId: localRef,
        whatsappHref: buildWhatsAppUrl(COMPANY_INFO.phoneDisplay, summary),
        mailtoHref: `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
          `Project Enquiry (${localRef}) — ${form.projectType}`
        )}&body=${encodeURIComponent(summary)}`,
        savedOffline: true,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Direct Contact Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#B89A62]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wide text-[#9A7B46]">
                Contact &amp; Project Enquiries
              </p>
            </div>
            <h2
              className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#172B45] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s Discuss Your Next Project.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Speak directly with Emebradu Jones regarding residential developments, subcontracting
              packages, civil infrastructure, road and drainage works, or building-material supply.
            </p>

            <div className="mt-8 space-y-4 rounded-lg border border-slate-200 bg-[#FAFAF8] p-6">
              <div className="flex items-center gap-4">
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-md border border-[#B89A62]/45 bg-white p-0.5">
                  <ImageWithFallback
                    src={COMPANY_INFO.portraitUrl}
                    alt="Emebradu Jones, Founder and Principal"
                    fallbackTitle={COMPANY_INFO.founder}
                    className="h-full w-full rounded-sm object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Principal Contact</p>
                  <p className="font-display mt-0.5 text-xl font-semibold text-[#172B45]">
                    {COMPANY_INFO.founder}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#9A7B46]">
                    Founder &amp; Principal · {COMPANY_INFO.name}
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-slate-200 pt-4">
                <a
                  href={`tel:${COMPANY_INFO.phoneInternational}`}
                  className="flex min-h-[44px] items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#172B45] transition-colors hover:border-[#172B45]"
                >
                  <Phone className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
                  <span className="ml-auto text-xs font-normal text-slate-500">Call directly</span>
                </a>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-3 rounded-md bg-[#172B45] px-4 py-2.5 text-sm font-semibold text-[#FAFAF8] transition-colors hover:bg-[#102035]"
                >
                  <MessageSquare className="h-4 w-4 text-[#E4CFA3]" aria-hidden="true" />
                  <span>WhatsApp Enquiry (+234)</span>
                  <span className="ml-auto font-mono text-xs text-slate-300 tabular-nums">
                    {COMPANY_INFO.phoneDisplay}
                  </span>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex min-h-[44px] items-center gap-3 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#172B45] transition-colors hover:border-[#172B45]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#B89A62]" aria-hidden="true" />
                  <span className="truncate">{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-[#FAFAF8] p-6 sm:p-8">
              {submittedResult ? (
                <div data-testid="enquiry-confirmation" className="space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs text-slate-500">
                        Reference: {submittedResult.referenceId}
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-bold text-[#172B45]">
                        {submittedResult.savedOffline
                          ? 'Enquiry Saved Locally (Offline Mode)'
                          : 'Project Enquiry Received'}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {submittedResult.savedOffline
                          ? 'You appear to be offline. Your enquiry has been saved on this device, and you can send it immediately via WhatsApp or email once connected.'
                          : 'Your project details have been logged for Emebradu Jones. For fastest response, you can also forward this structured summary directly via WhatsApp or email.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                    <a
                      href={submittedResult.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#172B45] px-5 py-2.5 text-sm font-semibold text-[#FAFAF8] hover:bg-[#102035]"
                    >
                      Send Summary on WhatsApp
                      <ArrowRight className="h-4 w-4 text-[#E4CFA3]" aria-hidden="true" />
                    </a>
                    <a
                      href={submittedResult.mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#172B45] hover:border-[#172B45]"
                    >
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedResult(null);
                        setForm({
                          fullName: '',
                          phone: '',
                          email: '',
                          projectLocation: '',
                          projectType: PROJECT_TYPES[0],
                          description: '',
                          budget: '',
                        });
                      }}
                      className="inline-flex min-h-[44px] items-center px-3 text-sm font-medium text-slate-600 hover:text-[#172B45]"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h3 className="font-display text-xl font-semibold text-[#172B45]">
                    Project Enquiry Form
                  </h3>
                  <p className="text-xs text-slate-600">
                    Share your scope, location, and contact details to start a structured
                    project conversation.
                  </p>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
                    >
                      {serverError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-fullName" className="block text-xs font-semibold text-[#172B45]">
                        Full name *
                      </label>
                      <input
                        id="enquiry-fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Chinedu Okafor"
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172B45] focus:border-[#172B45] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-rose-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-[#172B45]">
                        Phone number *
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g. 0803 000 0000"
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172B45] focus:border-[#172B45] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-email" className="block text-xs font-semibold text-[#172B45]">
                        Email *
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172B45] focus:border-[#172B45] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-700">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enquiry-location" className="block text-xs font-semibold text-[#172B45]">
                        Project location *
                      </label>
                      <input
                        id="enquiry-location"
                        name="projectLocation"
                        type="text"
                        required
                        value={form.projectLocation}
                        onChange={(e) => setForm({ ...form, projectLocation: e.target.value })}
                        placeholder="e.g. Umuahia, Abia State"
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172B45] focus:border-[#172B45] focus:outline-none"
                      />
                      {errors.projectLocation && (
                        <p className="mt-1 text-xs text-rose-700">{errors.projectLocation}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-type" className="block text-xs font-semibold text-[#172B45]">
                        Type of project *
                      </label>
                      <select
                        id="enquiry-type"
                        name="projectType"
                        value={form.projectType}
                        onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172B45] focus:border-[#172B45] focus:outline-none"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p className="mt-1 text-xs text-rose-700">{errors.projectType}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enquiry-budget" className="block text-xs font-semibold text-[#172B45]">
                        Estimated project budget (optional)
                      </label>
                      <input
                        id="enquiry-budget"
                        name="budget"
                        type="text"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        placeholder="e.g. NGN 50M - 150M"
                        className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172B45] focus:border-[#172B45] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-description" className="block text-xs font-semibold text-[#172B45]">
                      Brief project description *
                    </label>
                    <textarea
                      id="enquiry-description"
                      name="description"
                      rows={4}
                      required
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      placeholder="Describe the site stage, building type, civil works, or material supply needs..."
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172B45] focus:border-[#172B45] focus:outline-none"
                    />
                    {errors.description && (
                      <p className="mt-1 text-xs text-rose-700">{errors.description}</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#172B45] px-6 py-3 text-sm font-semibold text-[#FAFAF8] transition-colors hover:bg-[#102035] disabled:opacity-60 sm:w-auto"
                    >
                      {submitting ? 'Submitting Enquiry...' : 'Start a Conversation'}
                      <ArrowRight className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
