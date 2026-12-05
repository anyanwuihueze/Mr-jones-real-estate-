import React, { useState } from 'react';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { ABIA_THEMES } from '../data/companyData';
import type { AbiaOpportunityItem } from '../utils/portfolio';

interface AbiaStateSectionProps {
  opportunities: AbiaOpportunityItem[];
  onAddOpportunity: (item: AbiaOpportunityItem) => void;
  onRemoveOpportunity: (id: string) => void;
  onDiscussAbiaProject: () => void;
}

const OPPORTUNITY_GROUPS: AbiaOpportunityItem['group'][] = [
  'Current opportunities being monitored',
  'Potential subcontracting engagements',
  'Supplier partnerships',
  'Project collaboration enquiries',
];

export const AbiaStateSection: React.FC<AbiaStateSectionProps> = ({
  opportunities,
  onAddOpportunity,
  onRemoveOpportunity,
  onDiscussAbiaProject,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [group, setGroup] = useState<AbiaOpportunityItem['group']>(OPPORTUNITY_GROUPS[0]);
  const [title, setTitle] = useState('');
  const [corridorOrSite, setCorridorOrSite] = useState('');
  const [statusNote, setStatusNote] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !corridorOrSite.trim()) return;
    onAddOpportunity({
      id: `abia-${Date.now()}`,
      group,
      title: title.trim(),
      corridorOrSite: corridorOrSite.trim(),
      statusNote: statusNote.trim() || 'Monitoring official announcements',
    });
    setTitle('');
    setCorridorOrSite('');
    setStatusNote('');
    setShowAddForm(false);
  };

  return (
    <section id="abia-opportunities" className="scroll-mt-20 border-b border-slate-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#B89A62]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wide text-[#9A7B46]">
                Abia State: Infrastructure, Housing and Development Opportunities
              </p>
            </div>
            <h2
              className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#172B45] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Positioned for Emerging Construction Opportunities in Abia State.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              As infrastructure, housing, and urban development continue to evolve across Abia
              State, MEGA EJ CONSTRUCTION is interested in engaging with credible project owners,
              developers, main contractors, suppliers, and professional partners. We welcome
              conversations around suitable construction opportunities, subcontracting engagements,
              building-material supply, and project collaboration.
            </p>
          </div>

          <button
            type="button"
            onClick={onDiscussAbiaProject}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#172B45] px-5 py-3 text-sm font-semibold text-[#FAFAF8] transition-colors hover:bg-[#102035] whitespace-nowrap shrink-0 self-start lg:self-end"
          >
            Discuss an Abia State Project
            <ArrowRight className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
          </button>
        </div>

        {/* 4 Research-Backed Development Themes (A - D) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ABIA_THEMES.map((theme) => (
            <article
              key={theme.code}
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#FAFAF8] p-6"
            >
              <div>
                <p className="font-mono text-xs text-slate-500">
                  Theme {theme.code} · Market Awareness
                </p>
                <h3 className="font-display mt-2 text-xl font-bold text-[#172B45]">
                  {theme.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">{theme.facts}</p>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4">
                <p className="text-xs font-semibold text-[#172B45]">
                  Potential Construction-Sector Relevance
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {theme.relevance.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Explicit Honesty & Verification Disclosure */}
        <div className="mt-8 rounded-lg border border-slate-200 bg-[#F1F3F5] p-5 text-xs leading-relaxed text-slate-700">
          <p>
            <strong className="text-[#172B45]">Important Scope &amp; Verification Notice:</strong>{' '}
            MEGA EJ CONSTRUCTION presents this overview strictly for market awareness and
            business-development collaboration. Listing these public developments does not imply
            that MEGA EJ CONSTRUCTION has been awarded any of these contracts, nor does it claim
            status as an approved government contractor or official partner of the Abia State
            Government, African Development Bank, Islamic Development Bank, or Federal Government.
            All project information and procurement opportunities should be verified against official
            government and project-owner announcements.
          </p>
        </div>

        {/* Editable Abia Opportunity & Partnership Tracker */}
        <div className="mt-10 rounded-lg border border-slate-200 bg-[#FAFAF8] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#172B45]">
                Editable Collaboration &amp; Opportunity Watchlist
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Track active monitoring areas, subcontracting openings, supplier alignments, and
                collaboration enquiries across Abia State.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#172B45] hover:border-[#172B45]"
            >
              <Plus className="h-3.5 w-3.5 text-[#B89A62]" aria-hidden="true" />
              {showAddForm ? 'Cancel' : 'Add Opportunity Entry'}
            </button>
          </div>

          {showAddForm && (
            <form
              onSubmit={handleAdd}
              className="mt-4 grid grid-cols-1 gap-3 rounded-md border border-slate-200 bg-white p-4 sm:grid-cols-12"
            >
              <div className="sm:col-span-4">
                <label htmlFor="abia-group" className="block text-xs font-semibold text-[#172B45]">
                  Category
                </label>
                <select
                  id="abia-group"
                  value={group}
                  onChange={(e) => setGroup(e.target.value as AbiaOpportunityItem['group'])}
                  className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-xs text-[#172B45]"
                >
                  {OPPORTUNITY_GROUPS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-4">
                <label htmlFor="abia-title" className="block text-xs font-semibold text-[#172B45]">
                  Opportunity / Focus
                </label>
                <input
                  id="abia-title"
                  type="text"
                  required
                  placeholder="e.g. Drainage & kerb subcontract"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-xs text-[#172B45]"
                />
              </div>
              <div className="sm:col-span-4">
                <label htmlFor="abia-corridor" className="block text-xs font-semibold text-[#172B45]">
                  Corridor / Site
                </label>
                <input
                  id="abia-corridor"
                  type="text"
                  required
                  placeholder="e.g. Umuahia - Ohafia"
                  value={corridorOrSite}
                  onChange={(e) => setCorridorOrSite(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-xs text-[#172B45]"
                />
              </div>
              <div className="sm:col-span-9">
                <label htmlFor="abia-note" className="block text-xs font-semibold text-[#172B45]">
                  Status / Verification Note
                </label>
                <input
                  id="abia-note"
                  type="text"
                  placeholder="e.g. Open to main contractor pre-qualification"
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-xs text-[#172B45]"
                />
              </div>
              <div className="flex items-end sm:col-span-3">
                <button
                  type="submit"
                  className="w-full rounded-md bg-[#172B45] px-4 py-2 text-xs font-semibold text-[#FAFAF8] hover:bg-[#102035]"
                >
                  Save Entry
                </button>
              </div>
            </form>
          )}

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {opportunities.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-md border border-slate-200 bg-white p-4"
              >
                <div>
                  <p className="text-xs font-medium text-[#9A7B46]">{item.group}</p>
                  <p className="mt-1 text-sm font-semibold text-[#172B45]">{item.title}</p>
                  <p className="mt-1 text-xs text-slate-600">
                    {item.corridorOrSite} · {item.statusNote}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveOpportunity(item.id)}
                  aria-label={`Remove ${item.title}`}
                  className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
