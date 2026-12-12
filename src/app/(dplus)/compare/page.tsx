import '@/versions/dplus/site.css';
import '@/versions/dplus/styles/compare.css';
import type { Metadata } from 'next';
import CompareStudio from '@/versions/dplus/CompareStudio';

// Whole-page design comparison studio (2026-12-12): kept out of nav, sitemap and search.
export const metadata: Metadata = {
  title: 'Compare Design Options | Lashed.Ink',
  description: 'Side-by-side comparison workspace for Lashed.Ink homepage design options.',
  robots: { index: false, follow: false },
};

export default function ComparePage() {
  return <CompareStudio />;
}
