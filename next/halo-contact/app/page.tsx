/*! Contact · Next.js page · Motionmart · Halo pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put HaloContact.tsx and halo-contact.ts in components/halo/.
// HaloContact starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import HaloContact from '@/components/halo/HaloContact';

export default function Page() {
  return (
    <main>
      <HaloContact />
    </main>
  );
}
