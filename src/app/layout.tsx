import type { Metadata, Viewport } from 'next';
import '@fontsource/baloo-da-2/500.css';
import '@fontsource/baloo-da-2/600.css';
import '@fontsource/baloo-da-2/700.css';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/hind-siliguri/400.css';
import '@fontsource/hind-siliguri/600.css';
import './globals.css';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'PawSphere — Community Animal Rescue & Adoption in Bangladesh',
  description:
    'Report animals in distress, adopt a rescued friend, find vets and volunteer — one community platform for the animals of Bangladesh.',
  keywords: 'animal rescue, pet adoption, veterinary, Bangladesh, PawSphere',
  openGraph: {
    title: 'PawSphere',
    description: 'Every paw deserves a safe sphere.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FBF7EF' },
    { media: '(prefers-color-scheme: dark)', color: '#111915' },
  ],
};

// Applies the saved theme + language before first paint, so there is no flash.
const bootScript = `
try {
  var s = JSON.parse(localStorage.getItem('pawsphere-store') || '{}').state || {};
  var t = s.theme === 'dark' ? 'dark' : 'light';
  var r = document.documentElement;
  r.classList.remove('light','dark'); r.classList.add(t);
  if (s.language === 'bn') r.lang = 'bn';
} catch (e) {}
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <ThemeProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#FFFDF8',
                color: '#2F2A22',
                border: '1px solid rgba(47,42,34,0.1)',
                borderRadius: '14px',
                boxShadow: '0 10px 30px rgba(47,42,34,0.12)',
                fontFamily: 'var(--font-body)',
              },
              success: { iconTheme: { primary: '#3F7D4E', secondary: '#fff' } },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
