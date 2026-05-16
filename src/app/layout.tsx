import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Markdown Deck — Beautiful Presentations from Markdown',
  description:
    'Turn Markdown into beautiful interactive slide decks with themes, animations, and presenter mode. Free, open-source, no sign-up required.',
  keywords: ['markdown', 'presentation', 'slides', 'deck', 'presenter'],
  authors: [{ name: 'Markdown Deck' }],
  openGraph: {
    title: 'Markdown Deck',
    description: 'Turn Markdown into beautiful interactive slide decks',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a0a12',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
