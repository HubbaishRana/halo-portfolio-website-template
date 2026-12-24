/*! Work · Next.js page · Motionmart · Halo pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put HaloWork.tsx and halo-work.ts in components/halo/.
// HaloWork starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import HaloWork from '@/components/halo/HaloWork';

export default function Page() {
  return (
    <main>
      <HaloWork />
    </main>
  );
}
