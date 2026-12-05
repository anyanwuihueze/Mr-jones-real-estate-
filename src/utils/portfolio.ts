export type GalleryCategory =
  | 'All'
  | 'Residential Buildings'
  | 'Estate Development'
  | 'Roads and Drainage'
  | 'Construction in Progress'
  | 'Completed Projects'
  | 'Building Services';

export type ProjectStageKey = 'before' | 'during' | 'completed';

export interface StageSlot {
  imageUrl: string;
  caption: string;
  isIllustrative: boolean;
}

export interface ProjectRecord {
  id: string;
  code: string;
  title: string;
  statusLabel: string;
  isTemplate: boolean;
  isBlankPlaceholder?: boolean;
  location: string;
  completionDate: string;
  category: Exclude<GalleryCategory, 'All'>;
  client: string;
  scaleSummary: string;
  subcontractUnitDetails: string;
  role: string;
  scopeOfWork: string;
  technicalDetails: string;
  description: string;
  associatedElements: string[];
  stages: Record<ProjectStageKey, StageSlot>;
}

export interface GalleryItem {
  id: string;
  title: string;
  categories: Exclude<GalleryCategory, 'All'>[];
  stageLabel: 'Before' | 'During Construction' | 'Completed Project';
  location: string;
  year: string;
  role: string;
  description: string;
  imageUrl: string;
  isIllustrative: boolean;
  linkedProjectId?: string;
}

export interface AbiaOpportunityItem {
  id: string;
  group:
    | 'Current opportunities being monitored'
    | 'Potential subcontracting engagements'
    | 'Supplier partnerships'
    | 'Project collaboration enquiries';
  title: string;
  corridorOrSite: string;
  statusNote: string;
}

export function filterGalleryItems(items: GalleryItem[], category: GalleryCategory): GalleryItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.categories.includes(category));
}

export function clampSliderPercentage(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function mergeProjectUpdates(
  defaults: ProjectRecord[],
  overrides: Record<string, Partial<ProjectRecord>> | undefined | null
): ProjectRecord[] {
  if (!overrides) return defaults;
  return defaults.map((project) => {
    const patch = overrides[project.id];
    if (!patch) return project;
    return {
      ...project,
      ...patch,
      associatedElements: Array.isArray(patch.associatedElements)
        ? patch.associatedElements
        : project.associatedElements,
      stages: {
        before: { ...project.stages.before, ...(patch.stages?.before ?? {}) },
        during: { ...project.stages.during, ...(patch.stages?.during ?? {}) },
        completed: { ...project.stages.completed, ...(patch.stages?.completed ?? {}) },
      },
    };
  });
}

export function countPopulatedStages(project: ProjectRecord): number {
  return (['before', 'during', 'completed'] as ProjectStageKey[]).filter(
    (key) => project.stages[key].imageUrl.trim().length > 0
  ).length;
}
