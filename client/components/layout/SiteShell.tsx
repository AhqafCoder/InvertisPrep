'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import AnnouncementBanner from '@/components/layout/AnnouncementBanner';
import Footer from '@/components/layout/Footer';
import WrappedBanner from '@/components/layout/WrappedBanner';
import { SeasonProvider } from './Winter';

/**
 * Renders the public site chrome (announcement banner + Navbar + Footer +
 * Wrapped banner) only outside /admin routes. Admin pages provide
 * their own chrome via the shadcn sidebar layout.
 */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <SeasonProvider>
      {!isAdmin && (
        <>
          <AnnouncementBanner />
          <Navbar />
        </>
      )}
      <main className="flex-grow">{children}</main>
      {!isAdmin && (
        <>
          <Footer />
          <WrappedBanner />
        </>
      )}
    </SeasonProvider>
  );
}
