'use client';

import { useScrollProgress } from '@/hooks/useScrollProgress';

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] bg-transparent z-[9999] pointer-events-none">
      <div
        className="h-full bg-primary transition-all duration-75 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
