import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterGalleryItems,
  clampSliderPercentage,
  mergeProjectUpdates,
  countPopulatedStages,
  type GalleryItem,
  type ProjectRecord,
} from './portfolio';

const sampleGallery: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Site Clearing',
    categories: ['Residential Buildings', 'Construction in Progress'],
    stageLabel: 'Before',
    location: 'Sample Site',
    year: 'Illustrative',
    role: 'Subcontractor',
    description: 'Initial site prep',
    imageUrl: '/a.jpg',
    isIllustrative: true,
  },
  {
    id: 'g2',
    title: 'Drainage Channel',
    categories: ['Roads and Drainage', 'Estate Development'],
    stageLabel: 'During Construction',
    location: 'Sample Estate',
    year: 'Illustrative',
    role: 'Civil Works',
    description: 'Stormwater gutter',
    imageUrl: '/b.jpg',
    isIllustrative: true,
  },
];

test('filterGalleryItems returns all items for All and filters specific categories', () => {
  assert.equal(filterGalleryItems(sampleGallery, 'All').length, 2);
  assert.equal(filterGalleryItems(sampleGallery, 'Roads and Drainage').length, 1);
  assert.equal(filterGalleryItems(sampleGallery, 'Completed Projects').length, 0);
});

test('clampSliderPercentage bounds values cleanly between 0 and 100', () => {
  assert.equal(clampSliderPercentage(-25), 0);
  assert.equal(clampSliderPercentage(140), 100);
  assert.equal(clampSliderPercentage(64.4), 64);
  assert.equal(clampSliderPercentage(Number.NaN), 50);
});

test('mergeProjectUpdates preserves stage slots when partial fields are edited', () => {
  const base: ProjectRecord[] = [
    {
      id: 'p1',
      code: 'PROJECT 01',
      title: 'Estate',
      statusLabel: 'Editable',
      isTemplate: false,
      location: '',
      completionDate: '',
      category: 'Estate Development',
      client: '',
      scaleSummary: 'Approx. 200 units',
      subcontractUnitDetails: '',
      role: 'Subcontractor',
      scopeOfWork: '',
      technicalDetails: '',
      description: 'Desc',
      associatedElements: ['Drainage'],
      stages: {
        before: { imageUrl: '/before.jpg', caption: 'Before', isIllustrative: true },
        during: { imageUrl: '', caption: 'During', isIllustrative: false },
        completed: { imageUrl: '', caption: 'Done', isIllustrative: false },
      },
    },
  ];

  const merged = mergeProjectUpdates(base, {
    p1: {
      location: 'Lagos Mainland',
      stages: {
        before: { imageUrl: '/before.jpg', caption: 'Before', isIllustrative: true },
        during: { imageUrl: 'data:image/png;base64,abc', caption: 'Uploaded', isIllustrative: false },
        completed: { imageUrl: '', caption: 'Done', isIllustrative: false },
      },
    },
  });

  assert.equal(merged[0].location, 'Lagos Mainland');
  assert.equal(countPopulatedStages(merged[0]), 2);
  assert.equal(merged[0].stages.during.isIllustrative, false);
});
