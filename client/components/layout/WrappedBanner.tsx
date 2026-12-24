import Image from 'next/image';
import { ArrowUpRight, Sparkle } from 'lucide-react';
import nova from '@/assets/nova.webp';
import DismissibleBanner from './DismissibleBanner';

export default function WrappedBanner() {
  return (
    <DismissibleBanner
      name="InvertisPrep Wrapped 2026"
      storageKey="ip-wrapped-2026-dismissed"
      className="wrapped-banner sticky bottom-0 z-40 shrink-0 overflow-hidden rounded-t-2xl bg-linear-to-r from-[#2210b6] via-[#5944ff] to-[#d36bf7] pb-[env(safe-area-inset-bottom)] text-white print:hidden"
    >
      <a
        href="https://wrapped.invertisprep.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
      >
        <div className="relative flex h-16 items-center justify-between gap-2 pl-4 pr-10 sm:pl-8 sm:pr-16">
          <span className="text-sm font-bold tracking-tight max-[360px]:max-w-32 sm:text-lg">
            InvertisPrep Wrapped <span className="text-[#dafe00]">2026</span>
            <span className="hidden lg:inline"> is here!</span>
          </span>
          <span aria-hidden="true" className="absolute left-[58%] hidden -translate-x-1/2 items-center text-[88px] font-black leading-none tracking-tighter md:flex lg:left-[55%]">
            <Sparkle className="mr-4 size-6 fill-current text-[#dafe00]" />
            20
            <Image src={nova} alt="" width={112} height={112} loading="eager" className="relative -mx-3 rotate-12" />
            26
            <Sparkle className="ml-5 size-5 fill-current" />
          </span>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-2 text-xs font-bold text-zinc-900 group-hover:bg-[#dafe00] sm:px-5 sm:text-sm">
            <ArrowUpRight className="size-4" aria-hidden="true" />
            View now
          </span>
        </div>
      </a>
    </DismissibleBanner>
  );
}
