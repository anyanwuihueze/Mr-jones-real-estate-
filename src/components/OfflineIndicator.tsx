import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-md border border-[#B89A62]/40 bg-[#172B45] px-3.5 py-2 text-xs font-medium text-[#FAFAF8] shadow-lg"
    >
      <WifiOff className="h-3.5 w-3.5 text-[#B89A62]" aria-hidden="true" />
      <span>Offline Mode — Viewing cached portfolio content</span>
    </div>
  );
};
