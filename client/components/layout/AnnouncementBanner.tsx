import Link from 'next/link';
import { ArrowRight, BriefcaseBusiness } from 'lucide-react';
import DismissibleBanner from './DismissibleBanner';

export default function AnnouncementBanner() {
  return (
    <DismissibleBanner
      name="hiring announcement"
      storageKey="ip-hiring-dismissed"
      className="relative bg-[#facc15] px-10 text-zinc-900 print:hidden"
    >
      <Link
        href="/careers"
        className="group flex min-h-11 items-center justify-center gap-2 py-2 text-sm font-semibold"
      >
        <BriefcaseBusiness className="hidden size-4 min-[360px]:block" aria-hidden="true" />
        We’re hiring!
        <span className="flex items-center gap-1 underline underline-offset-4">
          View open roles
          <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Link>
    </DismissibleBanner>
  );
}
