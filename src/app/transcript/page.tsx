import type { Viewport } from 'next';
import './page.css';
import { LandingPage } from './LandingPage';

export { metadata } from './metadata';

export const viewport: Viewport = { themeColor: 'black', colorScheme: 'dark' };

export default function TranscriptLandingPage() {
  return <LandingPage />;
}
