'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { Gift, Snowflake } from 'lucide-react';
import nova from '@/assets/nova.webp';
import styles from './Winter.module.css';
import banner from './WrappedBanner.module.css';

type Season = 'christmas' | 'winter' | null;
const SeasonContext = createContext<Season>(null);
export const useSeason = () => useContext(SeasonContext);

// Both sites use the 2026 recap's campus calendar, regardless of browser time zone.
function currentSeason(): Season {
  const now = Date.now();
  if (now < Date.parse('2026-12-20T00:00:00+05:30') || now >= Date.parse('2027-01-06T00:00:00+05:30')) return null;
  return now < Date.parse('2026-12-27T00:00:00+05:30') ? 'christmas' : 'winter';
}

export function SeasonProvider({ children }: { children: ReactNode }) {
  const [season, setSeason] = useState<Season>(null);
  useEffect(() => {
    const update = () => setSeason(currentSeason());
    update();
    const timer = window.setInterval(update, 60000);
    return () => window.clearInterval(timer);
  }, []);

  return <SeasonContext.Provider value={season}>{children}</SeasonContext.Provider>;
}

export function SnowToggle() {
  const pathname = usePathname();
  const season = useSeason();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    try {
      setEnabled(sessionStorage.getItem('ip-snow') === 'on');
    } catch {
      // Keep the in-memory choice when storage is blocked.
    }
  }, []);

  if (!season || /^\/(quizz0|view|pyq|resources|resume-builder|ats-score)(\/|$)/.test(pathname)) return null;

  function toggle() {
    setEnabled(!enabled);
    try {
      sessionStorage.setItem('ip-snow', enabled ? 'off' : 'on');
    } catch {
      // The selection still works for this page.
    }
  }

  return (
    <>
      <button
        type="button"
        aria-label="Winter snow"
        aria-pressed={enabled}
        title={enabled ? 'Turn off snow' : 'Let it snow'}
        onClick={toggle}
        className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-indigo-500 hover:bg-indigo-50 aria-pressed:bg-indigo-600 aria-pressed:text-white">
        <Snowflake className="size-5" />
      </button>
      {enabled && createPortal(<span aria-hidden="true" className={styles.snow} />, document.body)}
    </>
  );
}

export function CampusSurprise() {
  const season = useSeason();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setOpen(false), 5500);
    return () => window.clearTimeout(timer);
  }, [open]);

  if (!season) return null;
  return (
    <>
      <button
        type="button"
        aria-label="Reveal Nova’s winter surprise"
        onClick={() => setOpen(!open)}
        className="absolute -right-2 -top-8 z-10 grid size-11 cursor-pointer place-items-center rounded-full text-sky-100 hover:bg-white/15 lg:right-4">
        <Snowflake className={`size-6 ${styles.glint}`} />
      </button>
      <span role="status" className="pointer-events-none absolute bottom-full left-0 mb-3 flex w-full items-end justify-center gap-2 lg:justify-start">
        {open && (
          <>
            <span className={styles.peek}>
              <Image src={nova} alt="Nova" width={56} height={56} />
              {season === 'christmas' && <span className={banner.hat} />}
            </span>
            <span className="max-w-64 rounded-2xl rounded-bl-sm bg-white px-4 py-2 text-left text-sm font-semibold text-indigo-950">
              You’ve done enough PYQs for today. Go get some hot chocolate. ☕
            </span>
          </>
        )}
      </span>
    </>
  );
}

export function FooterGift() {
  const season = useSeason();
  const [open, setOpen] = useState(false);
  if (season !== 'christmas') return <span className="text-white/20">.</span>;

  return (
    <span className="relative inline-block text-white/20">
      .
      <button
        type="button"
        aria-label="Unwrap a clue"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="absolute bottom-0 left-1/2 grid size-11 -translate-x-1/2 cursor-pointer place-items-center text-rose-400 hover:text-amber-200">
        <Gift className="size-6 sm:size-9" />
      </button>
      {open && (
        <span role="status" className="absolute top-full right-0 mt-4 w-56 rounded-2xl bg-white p-3 text-left text-sm font-semibold tracking-normal text-indigo-950">
          Find Nova in <a className="underline" href="https://wrapped.invertisprep.in/" target="_blank" rel="noopener noreferrer">Wrapped</a> and tap the hat. 🎁
        </span>
      )}
    </span>
  );
}
