import React, { useState } from 'react';
import { SlidersHorizontal, Upload, RotateCcw } from 'lucide-react';
import { clampSliderPercentage, type ProjectStageKey } from '../utils/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

interface TransformationStageData {
  before: string;
  during: string;
  completed: string;
}

interface TransformationShowcaseProps {
  stages: TransformationStageData;
  isCustom: boolean;
  onUploadStageImage: (stage: ProjectStageKey, dataUrl: string) => void;
  onResetStages: () => void;
}

const STAGE_META: Record<ProjectStageKey, { label: string; step: string; summary: string }> = {
  before: {
    label: 'Before: Undeveloped Land',
    step: 'Stage 01',
    summary: 'Cleared Nigerian laterite building plot with survey pegs and string lines prior to trench excavation.',
  },
  during: {
    label: 'During: Active Construction',
    step: 'Stage 02',
    summary: 'Reinforced concrete columns, deck formwork, hollow sandcrete blockwork, and safety-equipped site crew.',
  },
  completed: {
    label: 'After: Completed Duplex',
    step: 'Stage 03',
    summary: 'Professionally finished contemporary semi-luxury residential duplex from the same street orientation.',
  },
};

export const TransformationShowcase: React.FC<TransformationShowcaseProps> = ({
  stages,
  isCustom,
  onUploadStageImage,
  onResetStages,
}) => {
  const [compareLeft, setCompareLeft] = useState<ProjectStageKey>('before');
  const [compareRight, setCompareRight] = useState<ProjectStageKey>('completed');
  const [sliderValue, setSliderValue] = useState(52);
  const [activeCardStage, setActiveCardStage] = useState<ProjectStageKey>('during');

  const handleFileChange = (stage: ProjectStageKey, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadStageImage(stage, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clamped = clampSliderPercentage(sliderValue);

  return (
    <section id="transformation" className="scroll-mt-20 border-b border-slate-200 bg-[#FAFAF8] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#B89A62]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-wide text-[#9A7B46]">
                Site-to-Handover Visual Story
              </p>
            </div>
            <h2
              className="font-display mt-2.5 text-3xl font-semibold tracking-tight text-[#172B45] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              From Undeveloped Land to Completed Residential Delivery.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Inspect how a residential development transitions from cleared ground through structural
              reinforcement and blockwork to a finished semi-luxury home from a consistent street
              perspective.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white p-1">
              <button
                type="button"
                aria-pressed={compareLeft === 'before' && compareRight === 'completed'}
                onClick={() => {
                  setCompareLeft('before');
                  setCompareRight('completed');
                }}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors duration-75 whitespace-nowrap ${
                  compareLeft === 'before' && compareRight === 'completed'
                    ? 'bg-[#172B45] text-[#FAFAF8]'
                    : 'text-slate-600 hover:bg-[#F1F3F5]'
                }`}
              >
                Before vs. After
              </button>
              <button
                type="button"
                aria-pressed={compareLeft === 'before' && compareRight === 'during'}
                onClick={() => {
                  setCompareLeft('before');
                  setCompareRight('during');
                }}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors duration-75 whitespace-nowrap ${
                  compareLeft === 'before' && compareRight === 'during'
                    ? 'bg-[#172B45] text-[#FAFAF8]'
                    : 'text-slate-600 hover:bg-[#F1F3F5]'
                }`}
              >
                Before vs. During
              </button>
              <button
                type="button"
                aria-pressed={compareLeft === 'during' && compareRight === 'completed'}
                onClick={() => {
                  setCompareLeft('during');
                  setCompareRight('completed');
                }}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors duration-75 whitespace-nowrap ${
                  compareLeft === 'during' && compareRight === 'completed'
                    ? 'bg-[#172B45] text-[#FAFAF8]'
                    : 'text-slate-600 hover:bg-[#F1F3F5]'
                }`}
              >
                During vs. After
              </button>
            </div>

            {isCustom && (
              <button
                type="button"
                onClick={onResetStages}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-[#F1F3F5]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Illustrative Photos
              </button>
            )}
          </div>
        </div>

        {/* Interactive Split Comparison Viewport */}
        <div className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="relative aspect-[16/9] max-h-[500px] w-full overflow-hidden select-none bg-[#F1F3F5]">
            {/* Right (Target) Layer */}
            <div className="absolute inset-0">
              <ImageWithFallback
                src={stages[compareRight]}
                alt={STAGE_META[compareRight].label}
                fallbackTitle={STAGE_META[compareRight].label}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Left (Earlier) Clipped Layer */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - clamped}% 0 0)` }}
            >
              <ImageWithFallback
                src={stages[compareLeft]}
                alt={STAGE_META[compareLeft].label}
                fallbackTitle={STAGE_META[compareLeft].label}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Vertical Divider Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-[#FAFAF8] shadow-[0_0_0_1px_rgba(23,43,69,0.45)]"
              style={{ left: `${clamped}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#172B45]/20 bg-[#FAFAF8] text-[#172B45] shadow-md">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              </div>
            </div>

            {/* Corner Stage Captions */}
            <div className="pointer-events-none absolute top-4 left-4 z-20 rounded bg-[#172B45]/85 px-3 py-1.5 text-xs font-medium text-[#FAFAF8]">
              {STAGE_META[compareLeft].label}
            </div>
            <div className="pointer-events-none absolute top-4 right-4 z-20 rounded bg-[#172B45]/85 px-3 py-1.5 text-xs font-medium text-[#FAFAF8]">
              {STAGE_META[compareRight].label}
            </div>

            {/* Transparent Range Input Overlay for Drag & Keyboard Accessibility */}
            <label htmlFor="construction-comparison-slider" className="sr-only">
              Compare construction stages slider
            </label>
            <input
              id="construction-comparison-slider"
              type="range"
              min={0}
              max={100}
              value={clamped}
              onChange={(e) => setSliderValue(Number(e.target.value))}
              className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-white px-5 py-3.5 text-xs text-slate-600">
            <p>
              <strong className="text-[#172B45]">Honest Visual Disclosure:</strong>{' '}
              {isCustom
                ? 'Displaying uploaded project photographs in comparison view.'
                : 'Illustrative concept imagery showing believable construction progression from the same camera orientation. Replace any slot below with genuine site photos.'}
            </p>
            <span className="font-mono text-slate-500 tabular-nums">Split: {clamped}%</span>
          </div>
        </div>

        {/* Three-Stage Documentary Sequence + Replaceable Upload Slots */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {(['before', 'during', 'completed'] as ProjectStageKey[]).map((key) => {
            const meta = STAGE_META[key];
            const isSelected = activeCardStage === key;
            return (
              <article
                key={key}
                className={`flex flex-col justify-between rounded-lg border bg-white transition-colors ${
                  isSelected ? 'border-[#172B45]' : 'border-slate-200'
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCardStage(key);
                      if (key === 'before') {
                        setCompareLeft('before');
                        setCompareRight('completed');
                      } else if (key === 'during') {
                        setCompareLeft('before');
                        setCompareRight('during');
                      } else {
                        setCompareLeft('during');
                        setCompareRight('completed');
                      }
                    }}
                    className="block w-full text-left"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-t-lg bg-[#F1F3F5]">
                      <ImageWithFallback
                        src={stages[key]}
                        alt={meta.label}
                        fallbackTitle={meta.label}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </button>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono">{meta.step}</span>
                      <span>{isCustom ? 'Custom / Uploaded' : 'Illustrative Visual'}</span>
                    </div>
                    <h3 className="font-display mt-2 text-lg font-semibold text-[#172B45]">
                      {meta.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{meta.summary}</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 px-5 py-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#172B45] hover:text-[#9A7B46]">
                    <Upload className="h-3.5 w-3.5 text-[#B89A62]" aria-hidden="true" />
                    <span>Replace {meta.step} Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handleFileChange(key, e.target.files?.[0])}
                    />
                  </label>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
