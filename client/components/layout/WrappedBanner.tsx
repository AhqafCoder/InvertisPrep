'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Sparkle } from 'lucide-react';
import nova from '@/assets/nova.webp';
import DismissibleBanner from './DismissibleBanner';
import styles from './WrappedBanner.module.css';
import { useSeason } from './Winter';

export default function WrappedBanner() {
  const season = useSeason();
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    if (!celebrating) return;
    const timer = window.setTimeout(() => setCelebrating(false), 4500);
    return () => window.clearTimeout(timer);
  }, [celebrating]);

  return (
    <DismissibleBanner
      name="InvertisPrep Wrapped 2026"
      storageKey="ip-wrapped-2026-dismissed"
      className="wrapped-banner sticky bottom-0 z-40 shrink-0 overflow-hidden rounded-t-2xl bg-linear-to-r from-[#2210b6] via-[#5944ff] to-[#d36bf7] pb-[env(safe-area-inset-bottom)] text-white print:hidden"
    >
      <div className="relative flex h-16 items-center pl-4 pr-10 sm:pl-8 sm:pr-16" data-celebrating={celebrating}>
        {celebrating && <span aria-hidden="true" className={styles.snow} />}
        <span role="status" className="max-w-40 text-xs font-bold tracking-tight min-[400px]:max-w-56 sm:text-base lg:max-w-80">
          {celebrating && (
            <>
              Even the <span className="text-[#dafe00]">10 PM Club</span> gets a {season === 'christmas' ? 'Christmas break. 🎄' : 'winter break. ❄️'}
            </>
          )}
        </span>
        {!celebrating && (
          <span className="text-sm font-bold tracking-tight sm:text-lg">
            InvertisPrep <br className="sm:hidden" />
            Wrapped <span className="text-[#dafe00]">2026</span>
            <span className="hidden lg:inline"> is here!</span>
          </span>
        )}
        <div className={styles.art}>
          <span aria-hidden="true" className="hidden items-center md:flex">
            <Sparkle className="mr-4 hidden size-6 fill-current text-[#dafe00] lg:block" />20
          </span>
          {season ? (
            <button
              type="button"
              aria-label="Reveal Nova’s holiday surprise"
              onClick={() => setCelebrating(true)}
              className={styles.nova}
            >
              <Image src={nova} alt="" width={72} height={72} loading="eager" />
              {season === 'christmas' ? (
                <span className={styles.hat} />
              ) : (
                <span className="absolute inset-x-0 top-1 text-center text-xl">❄️</span>
              )}
            </button>
          ) : (
            <Image src={nova} alt="" width={88} height={88} className="hidden rotate-12 md:block" />
          )}
          <span aria-hidden="true" className="hidden items-center md:flex">
            26<Sparkle className="ml-5 hidden size-5 fill-current lg:block" />
          </span>
        </div>
        <a
          href="https://wrapped.invertisprep.in/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View InvertisPrep Wrapped 2026"
          className="ml-auto flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-2 text-xs font-bold text-zinc-900 before:absolute before:inset-0 hover:bg-[#dafe00] sm:px-5 sm:text-sm"
        >
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className={celebrating ? 'hidden min-[480px]:inline' : ''}>View now</span>
        </a>
      </div>
    </DismissibleBanner>
  );
}
