/*! About · Next.js page · Motionmart · Halo pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put HaloAbout.tsx and halo-about.ts in components/halo/.
// HaloAbout starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import HaloAbout from '@/components/halo/HaloAbout';

export default function Page() {
  return (
    <main>
      <HaloAbout />
    </main>
  );
}
