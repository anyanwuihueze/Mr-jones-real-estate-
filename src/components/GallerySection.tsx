import React, { useState } from 'react';
import { Expand, Upload, X } from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/companyData';
import { filterGalleryItems, type GalleryCategory, type GalleryItem } from '../utils/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

interface GallerySectionProps {
  items: GalleryItem[];
  onReplaceGalleryImage: (itemId: string, dataUrl: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  items,
  onReplaceGalleryImage,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems = filterGalleryItems(items, selectedCategory);

  const handleUpload = (itemId: string, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const newUrl = reader.result;
      onReplaceGalleryImage(itemId, newUrl);
      if (lightboxItem && lightboxItem.id === itemId) {
        setLightboxItem({ ...lightboxItem, imageUrl: newUrl, isIllustrative: false });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="gallery" className="scroll-mt-20 border-b border-slate-200 bg-[#FAFAF8] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-px w-6 bg-[#B89A62]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-wide text-[#9A7B46]">Project Gallery</p>
          </div>
          <h2
            className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#172B45] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Construction Progress, Civil Works &amp; Completed Estates.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Filter documentary visuals across construction phases and building disciplines. Any slot
            can be replaced directly with genuine MEGA EJ CONSTRUCTION site photographs.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-1.5"
          role="tablist"
          aria-label="Gallery category filters"
        >
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === category
                  ? 'bg-[#172B45] text-[#FAFAF8]'
                  : 'text-slate-600 hover:bg-[#F1F3F5] hover:text-[#172B45]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Responsive Media Grid */}
        {visibleItems.length === 0 ? (
          <div className="mt-8 rounded-lg border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
            No gallery visuals match the selected category.
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                data-testid={`gallery-card-${item.id}`}
                className="flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-white"
              >
                <div>
                  <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F1F3F5]">
                    <ImageWithFallback
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      aria-label={`Inspect ${item.title}`}
                      className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-[#172B45]/85 px-3 py-1.5 text-xs font-medium text-white hover:bg-[#172B45]"
                    >
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      Inspect
                    </button>
                  </div>

                  <div className="p-5">
                    <p className="text-xs text-slate-500">
                      <span>{item.stageLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.isIllustrative ? 'Illustrative Visual' : 'Verified Photo'}</span>
                    </p>
                    <h3 className="font-display mt-1.5 text-lg font-semibold text-[#172B45]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-5 py-3 text-xs">
                  <span className="text-slate-500 truncate">{item.role}</span>
                  <label className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#172B45] hover:text-[#9A7B46] whitespace-nowrap shrink-0">
                    <Upload className="h-3.5 w-3.5 text-[#B89A62]" aria-hidden="true" />
                    <span>Replace</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handleUpload(item.id, e.target.files?.[0])}
                    />
                  </label>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B45]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-heading"
        >
          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-xs text-slate-500">
                  {lightboxItem.stageLabel} · {lightboxItem.location} ·{' '}
                  {lightboxItem.isIllustrative ? 'Illustrative concept visual' : 'Uploaded project photo'}
                </p>
                <h3 id="lightbox-heading" className="font-display mt-1 text-xl font-bold text-[#172B45]">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-[#172B45]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full bg-[#F1F3F5]">
              <ImageWithFallback
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                fallbackTitle={lightboxItem.title}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 p-6">
              <div className="max-w-2xl">
                <p className="text-sm leading-relaxed text-slate-700">{lightboxItem.description}</p>
                <p className="mt-2 text-xs text-slate-500">
                  Role: {lightboxItem.role} · Categories: {lightboxItem.categories.join(', ')}
                </p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-[#FAFAF8] px-4 py-2 text-xs font-semibold text-[#172B45] hover:border-[#172B45]">
                <Upload className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
                <span>Upload Genuine Site Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleUpload(lightboxItem.id, e.target.files?.[0])}
                />
              </label>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
