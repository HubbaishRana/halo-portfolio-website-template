/*! Case study · Next.js page · Motionmart · Halo pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put HaloCase.tsx and halo-case.ts in components/halo/.
// HaloCase starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import HaloCase from '@/components/halo/HaloCase';

export default function Page() {
  return (
    <main>
      <HaloCase />
    </main>
  );
}
