import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'hero' | 'compact';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'hero' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const baseClass =
    variant === 'compact'
      ? 'inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#172B45] transition-colors hover:border-[#172B45] hover:bg-[#F1F3F5] whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B45]'
      : 'inline-flex items-center gap-2 border border-slate-300 bg-white/90 px-4 py-3 text-sm font-semibold text-[#172B45] transition-colors hover:border-[#172B45] hover:bg-[#F1F3F5] whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B45]';

  if (isInstallable) {
    return (
      <button type="button" onClick={install} className={baseClass}>
        <Download className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
        Install App
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button type="button" onClick={() => setShowGuide(true)} className={baseClass}>
          <Smartphone className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
          Install on iOS
        </button>

        {showGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B45]/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-heading"
          >
            <div className="w-full max-w-sm rounded-lg border border-slate-200 bg-[#FAFAF8] p-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <h3 id="ios-install-heading" className="font-display text-lg font-semibold text-[#172B45]">
                  Install MEGA EJ CONSTRUCTION
                </h3>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="Close iOS install instructions"
                  className="rounded-md p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-[#172B45]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
                <li>1. Tap the <strong>Share</strong> icon in your Safari browser bar.</li>
                <li>2. Scroll down and select <strong>Add to Home Screen</strong>.</li>
                <li>3. Tap <strong>Add</strong> for quick offline portfolio access.</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="mt-6 w-full rounded-md bg-[#172B45] px-4 py-2.5 text-sm font-semibold text-[#FAFAF8] hover:bg-[#102035]"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setShowGuide(true)} className={baseClass}>
        <Download className="h-4 w-4 text-[#B89A62]" aria-hidden="true" />
        Save App to Device
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172B45]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-heading"
        >
          <div className="w-full max-w-sm rounded-lg border border-slate-200 bg-[#FAFAF8] p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <h3 id="pwa-install-heading" className="font-display text-lg font-semibold text-[#172B45]">
                Install Web App
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="rounded-md p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-[#172B45]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              To install <strong>MEGA EJ CONSTRUCTION</strong> as an app on desktop or mobile, open your browser menu and select <strong>Install app</strong> or <strong>Add to Home screen</strong>.
            </p>
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full rounded-md bg-[#172B45] px-4 py-2.5 text-sm font-semibold text-[#FAFAF8] hover:bg-[#102035]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
