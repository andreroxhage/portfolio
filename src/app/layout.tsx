import React from 'react';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import FloatingNav from './components/Navbar/FloatingNav';
import ThemeToggle from './components/ThemeToggle';
import { ProjectHoverProvider } from './contexts/ProjectHoverContext';
import { ThemeProvider } from './contexts/ThemeContext';
import QueryProvider from './components/QueryProvider';

export const metadata: Metadata = {
  metadataBase: new URL('https://andreroxhage.com'),
  title: 'André Roxhage | Design Engineer',
  description:
    "I'm a design engineer at Netlight, working with both software development and design. Here are projects I've designed and built, and what I learned from them.",
  authors: [{ name: 'André Roxhage' }],
  openGraph: {
    title: 'André Roxhage - Projects and Portfolio',
    description:
      "I'm a design engineer at Netlight, working with both software development and design. Here are projects I've designed and built, and what I learned from them.",
    images: ['/images/preview.png'],
    url: 'https://andreroxhage.com',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    apple: '/apple-touch-icon.png',
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'oklch(0.975 0.005 85)' },
    { media: '(prefers-color-scheme: dark)', color: 'oklch(0.115 0.002 90)' },
  ],
};

const FOIWT_SCRIPT = `(function(){try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme:dark)').matches;if(s==='dark'||(s!=='light'&&d))document.documentElement.classList.add('dark')}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      style={{ scrollBehavior: 'smooth' }}
      className="overflow-x-hidden w-full font-sans"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: FOIWT_SCRIPT }} />
      </head>
      <body className="bg-background text-foreground">
        <ThemeProvider>
          <QueryProvider>
            <ProjectHoverProvider>
              {/* The Transcript landing page hides this wrapper (transcript/page.css) */}
              <div data-site-chrome>
                <FloatingNav />
                <ThemeToggle />
              </div>
              {children}
            </ProjectHoverProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
