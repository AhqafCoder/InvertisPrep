'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface DismissibleBannerProps {
  name: string;
  storageKey: string;
  className: string;
  children: ReactNode;
}

export default function DismissibleBanner({ name, storageKey, className, children }: DismissibleBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      setDismissed(sessionStorage.getItem(storageKey) === 'true');
    } catch {
      // Storage may be disabled in private browsing.
    }
  }, [storageKey]);

  function dismiss() {
    setDismissed(true);
    try {
      sessionStorage.setItem(storageKey, 'true');
    } catch {
      // The banner stays hidden until the page reloads.
    }
  }

  if (dismissed) return null;

  return (
    <aside aria-label={name} className={className}>
      {children}
      <button
        type="button"
        onClick={dismiss}
        aria-label={`Dismiss ${name}`}
        className="absolute inset-y-0 right-0 flex w-10 items-center justify-center hover:bg-black/10 sm:w-12"
      >
        <X className="size-4" />
      </button>
    </aside>
  );
}
