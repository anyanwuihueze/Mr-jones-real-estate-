import React, { useState } from 'react';
import { Edit3, Upload, X, Check, FolderOpen } from 'lucide-react';
import {
  countPopulatedStages,
  type GalleryCategory,
  type ProjectRecord,
  type ProjectStageKey,
} from '../utils/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

interface ProjectsSectionProps {
  projects: ProjectRecord[];
  onUpdateProject: (projectId: string, updated: ProjectRecord) => void;
  onEnquireProject: (projectTitle: string) => void;
}

const PROJECT_CATEGORIES: Exclude<GalleryCategory, 'All'>[] = [
  'Residential Buildings',
  'Estate Development',
  'Roads and Drainage',
  'Construction in Progress',
  'Completed Projects',
  'Building Services',
];

const STAGE_TABS: { key: ProjectStageKey; label: string }[] = [
  { key: 'before', label: 'Before' },
  { key: 'during', label: 'During' },
  { key: 'completed', label: 'Completed' },
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onUpdateProject,
  onEnquireProject,
}) => {
  const [selectedStages, setSelectedStages] = useState<Record<string, ProjectStageKey>>({
    'project-01': 'during',
    'project-02': 'before',
  });
  const [editingProject, setEditingProject] = useState<ProjectRecord | null>(null);
  const [savedProjectId, setSavedProjectId] = useState<string | null>(null);

  const featuredProjects = projects.filter((p) => !p.isTemplate);
  const templateProjects = projects.filter((p) => p.isTemplate);

  const getStage = (projectId: string): ProjectStageKey =>
    selectedStages[projectId] ?? 'completed';

  const setStage = (projectId: string, stage: ProjectStageKey) => {
    setSelectedStages((prev) => ({ ...prev, [projectId]: stage }));
  };

  const handleStageImageUpload = (stage: ProjectStageKey, file?: File) => {
    if (!file || !editingProject) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const resultUrl = reader.result;
      setEditingProject((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          isBlankPlaceholder: false,
          stages: {
            ...prev.stages,
            [stage]: {
              ...prev.stages[stage],
              imageUrl: resultUrl,
              isIllustrative: false,
            },
          },
        };
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    onUpdateProject(editingProject.id, {
      ...editingProject,
      isBlankPlaceholder: false,
    });
    setSavedProjectId(editingProject.id);
    setEditingProject(null);
    window.setTimeout(() => setSavedProjectId(null), 3500);
  };

  const renderProjectCard = (project: ProjectRecord, isFeatured: boolean) => {
    const activeStageKey = getStage(project.id);
    const activeStage = project.stages[activeStageKey];
    const photoCount = countPopulatedStages(project);

    return (
      <article
        key={project.id}
        data-testid={`project-card-${project.id}`}
        className="flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-white"
      >
        <div>
          {/* Stage Media Container */}
          <div className={`relative w-full overflow-hidden bg-[#F1F3F5] ${isFeatured ? 'aspect-[16/10]' : 'aspect-[16/10]'}`}>
            <ImageWithFallback
              src={activeStage.imageUrl}
              alt={`${project.title} — ${activeStageKey} stage`}
              fallbackTitle={`${project.title} · ${activeStageKey.toUpperCase()} Slot`}
              fallbackSubtitle={
                activeStage.caption || 'Click "Edit & Upload Photos" to add verified site photography.'
              }
              className="h-full w-full object-cover"
            />

            {activeStage.imageUrl && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#172B45]/85 via-[#172B45]/40 to-transparent p-4 pt-10 text-xs text-white">
                <p className="font-medium">
                  {activeStage.isIllustrative ? 'Illustrative visual' : 'Project photograph'} ·{' '}
                  {activeStageKey === 'before'
                    ? 'Before'
                    : activeStageKey === 'during'
                    ? 'During Construction'
                    : 'Completed'}
                </p>
                {activeStage.caption && (
                  <p className="mt-0.5 text-slate-200/90 line-clamp-2">{activeStage.caption}</p>
                )}
              </div>
            )}
          </div>

          {/* Stage Selector Bar */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-[#FAFAF8] px-4 py-2">
            <div className="flex items-center gap-1" role="tablist" aria-label={`${project.title} stage photos`}>
              {STAGE_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={activeStageKey === tab.key}
                  onClick={() => setStage(project.id, tab.key)}
                  className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    activeStageKey === tab.key
                      ? 'bg-[#172B45] text-[#FAFAF8]'
                      : 'text-slate-600 hover:bg-slate-200/70 hover:text-[#172B45]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {photoCount}/3 photos
            </span>
          </div>

          {/* Card Content */}
          <div className="p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-medium text-[#172B45]">{project.code}</span>
              <span aria-hidden="true">·</span>
              <span>{project.statusLabel}</span>
            </div>

            <h3 className="font-display mt-2 text-xl font-semibold text-[#172B45] sm:text-2xl">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.description}</p>

            {/* Structured Editable Metadata Table */}
            <dl className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 text-xs">
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                <dt className="font-medium text-slate-500">Role</dt>
                <dd className="sm:col-span-2 font-medium text-[#172B45]">
                  {project.role || <span className="italic text-slate-400">Pending completion</span>}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                <dt className="font-medium text-slate-500">Location</dt>
                <dd className="sm:col-span-2 text-slate-700">
                  {project.location || <span className="italic text-slate-400">Blank — editable</span>}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                <dt className="font-medium text-slate-500">Timeline / Completion</dt>
                <dd className="sm:col-span-2 text-slate-700">
                  {project.completionDate || <span className="italic text-slate-400">Blank — editable</span>}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                <dt className="font-medium text-slate-500">Scale &amp; Units</dt>
                <dd className="sm:col-span-2 text-slate-700">
                  {project.scaleSummary || <span className="italic text-slate-400">Blank — editable</span>}
                </dd>
              </div>
              {project.id === 'project-01' && (
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                  <dt className="font-medium text-slate-500">Subcontract Units</dt>
                  <dd className="sm:col-span-2 text-slate-700">
                    {project.subcontractUnitDetails}
                  </dd>
                </div>
              )}
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                <dt className="font-medium text-slate-500">Scope</dt>
                <dd className="sm:col-span-2 text-slate-700">
                  {project.scopeOfWork || <span className="italic text-slate-400">Blank — editable</span>}
                </dd>
              </div>
              {project.associatedElements.length > 0 && (
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                  <dt className="font-medium text-slate-500">Project Elements</dt>
                  <dd className="sm:col-span-2 text-slate-700">
                    {project.associatedElements.join(' · ')}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-[#FAFAF8] px-6 py-3.5">
          <button
            type="button"
            onClick={() => setEditingProject(structuredClone(project))}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#172B45] transition-colors hover:border-[#172B45] hover:bg-[#F1F3F5]"
          >
            <Edit3 className="h-3.5 w-3.5 text-[#B89A62]" aria-hidden="true" />
            Edit Details &amp; Upload Photos
          </button>

          {savedProjectId === project.id ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Saved
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onEnquireProject(project.title)}
              className="text-xs font-semibold text-[#172B45] underline-offset-4 hover:underline"
            >
              Discuss similar scope →
            </button>
          )}
        </div>
      </article>
    );
  };

  return (
    <section id="projects" className="scroll-mt-20 border-b border-slate-200 bg-[#FAFAF8] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#B89A62]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wide text-[#9A7B46]">
              Selected Project Experience
            </p>
          </div>
          <h2
            className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#172B45] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Documented Experience &amp; Editable Project Records.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Every record reflects MEGA EJ CONSTRUCTION&apos;s actual role without exaggeration. Edit
            fields or upload verified Before, During, and Completed photographs directly into any
            project slot.
          </p>
        </div>

        {/* Primary Featured Records: Project 01 & Project 02 */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {featuredProjects.map((project) => renderProjectCard(project, true))}
        </div>

        {/* Reusable Project Templates (4 Templates) */}
        <div className="mt-14 border-t border-slate-200 pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#9A7B46]">
                Portfolio Structure
              </p>
              <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#172B45]">
                Reusable Project Templates for Future Documentation
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                Four structured templates supporting project name, location, category, authorized
                client disclosure, scope, timeline, company role, and before-and-after photography.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <FolderOpen className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
              4 editable templates ready
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {templateProjects.map((template) => renderProjectCard(template, false))}
          </div>
        </div>
      </div>

      {/* Project Editor Modal */}
      {editingProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B45]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-editor-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-slate-200 bg-[#FAFAF8] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="font-mono text-xs text-slate-500">{editingProject.code}</p>
                <h3 id="project-editor-title" className="font-display text-xl font-bold text-[#172B45]">
                  Edit Project Record &amp; Photographs
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                aria-label="Close project editor"
                className="rounded-md p-2 text-slate-500 hover:bg-slate-200/70 hover:text-[#172B45]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="edit-project-title" className="block text-xs font-semibold text-[#172B45]">
                    Project Name
                  </label>
                  <input
                    id="edit-project-title"
                    type="text"
                    value={editingProject.title}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, title: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                  />
                </div>
                <div>
                  <label htmlFor="edit-project-category" className="block text-xs font-semibold text-[#172B45]">
                    Project Category
                  </label>
                  <select
                    id="edit-project-category"
                    value={editingProject.category}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value as Exclude<GalleryCategory, 'All'>,
                      })
                    }
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                  >
                    {PROJECT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="edit-project-location" className="block text-xs font-semibold text-[#172B45]">
                    Location
                  </label>
                  <input
                    id="edit-project-location"
                    type="text"
                    placeholder="e.g. Umuahia, Abia State"
                    value={editingProject.location}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, location: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                  />
                </div>
                <div>
                  <label htmlFor="edit-project-timeline" className="block text-xs font-semibold text-[#172B45]">
                    Completion Date / Timeline
                  </label>
                  <input
                    id="edit-project-timeline"
                    type="text"
                    placeholder="e.g. Q4 2024 or Ongoing"
                    value={editingProject.completionDate}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, completionDate: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="edit-project-role" className="block text-xs font-semibold text-[#172B45]">
                    MEGA EJ CONSTRUCTION&apos;s Role
                  </label>
                  <input
                    id="edit-project-role"
                    type="text"
                    placeholder="e.g. Subcontractor to main contractor"
                    value={editingProject.role}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, role: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                  />
                </div>
                <div>
                  <label htmlFor="edit-project-client" className="block text-xs font-semibold text-[#172B45]">
                    Client (Where Disclosure Is Authorized)
                  </label>
                  <input
                    id="edit-project-client"
                    type="text"
                    value={editingProject.client}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, client: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="edit-project-scale" className="block text-xs font-semibold text-[#172B45]">
                    Project Scale
                  </label>
                  <input
                    id="edit-project-scale"
                    type="text"
                    value={editingProject.scaleSummary}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, scaleSummary: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                  />
                </div>
                <div>
                  <label htmlFor="edit-project-units" className="block text-xs font-semibold text-[#172B45]">
                    Subcontract Units / Type Covered
                  </label>
                  <input
                    id="edit-project-units"
                    type="text"
                    value={editingProject.subcontractUnitDetails}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        subcontractUnitDetails: e.target.value,
                      })
                    }
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="edit-project-scope" className="block text-xs font-semibold text-[#172B45]">
                  Precise Scope of Work
                </label>
                <textarea
                  id="edit-project-scope"
                  rows={2}
                  value={editingProject.scopeOfWork}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, scopeOfWork: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                />
              </div>

              <div>
                <label htmlFor="edit-project-desc" className="block text-xs font-semibold text-[#172B45]">
                  Project Description
                </label>
                <textarea
                  id="edit-project-desc"
                  rows={2}
                  value={editingProject.description}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, description: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                />
              </div>

              <div>
                <label htmlFor="edit-project-tech" className="block text-xs font-semibold text-[#172B45]">
                  Additional Technical Details
                </label>
                <input
                  id="edit-project-tech"
                  type="text"
                  value={editingProject.technicalDetails}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, technicalDetails: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-[#172B45]"
                />
              </div>

              {/* Replaceable Before / During / Completed Image Slots */}
              <div className="border-t border-slate-200 pt-4">
                <p className="text-xs font-semibold text-[#172B45]">
                  Before, During &amp; Completed Photographs
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {STAGE_TABS.map((tab) => {
                    const slot = editingProject.stages[tab.key];
                    return (
                      <div key={tab.key} className="rounded-md border border-slate-200 bg-white p-3">
                        <p className="text-xs font-semibold text-[#172B45]">{tab.label}</p>
                        <div className="mt-2 aspect-[16/10] overflow-hidden rounded bg-[#F1F3F5]">
                          <ImageWithFallback
                            src={slot.imageUrl}
                            alt={`${editingProject.title} ${tab.label}`}
                            fallbackTitle="Empty Slot"
                            fallbackSubtitle="No photo yet"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <label className="mt-2.5 flex cursor-pointer items-center justify-center gap-1.5 rounded border border-slate-300 bg-[#FAFAF8] px-2.5 py-1.5 text-xs font-medium text-[#172B45] hover:bg-[#F1F3F5]">
                          <Upload className="h-3.5 w-3.5 text-[#B89A62]" aria-hidden="true" />
                          <span>Upload Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => handleStageImageUpload(tab.key, e.target.files?.[0])}
                          />
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-[#F1F3F5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-[#172B45] px-5 py-2 text-sm font-semibold text-[#FAFAF8] hover:bg-[#102035]"
                >
                  Save Project Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
