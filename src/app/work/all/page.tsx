import type { Metadata } from 'next';
import { SimpleList } from '@/app/components/SimpleList';

// Every piece of work, the hidden experiments too. Not linked from the site.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AllWorkPage() {
  return <SimpleList showAll />;
}
