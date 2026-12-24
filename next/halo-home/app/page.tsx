/*! Home · Next.js page · Motionmart · Halo pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put HaloHome.tsx and halo-home.ts in components/halo/.
// HaloHome starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import HaloHome from '@/components/halo/HaloHome';

export default function Page() {
  return (
    <main>
      <HaloHome />
    </main>
  );
}
