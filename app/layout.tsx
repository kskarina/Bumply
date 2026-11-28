import type { Metadata } from 'next';
import { Comfortaa } from 'next/font/google';
import localFont from 'next/font/local';
import { Toaster } from 'react-hot-toast';
import TanStackProvider from '@/components/TanStackProvider/TanStackProvider';
import AuthProvider from '@/components/AuthProvider/AuthProvider';
import ThemeProvider from '@/components/ThemeProvider/ThemeProvider';
import AppShell from '@/components/AppShell/AppShell';
import 'modern-normalize/modern-normalize.css';
import './globals.css';
import './theme.css';

// Lato 2.0 підключений локально: у Google Fonts немає кирилиці і жирностей 500/600
const lato = localFont({
  src: [
    {
      path: './fonts/Lato-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/Lato-Medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/Lato-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: './fonts/Lato-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-lato',
  display: 'swap',
});

const comfortaa = Comfortaa({
  subsets: ['latin', 'cyrillic'],
  weight: ['700'],
  variable: '--font-comfortaa',
  display: 'swap',
});

const themeScript = `
  try {
    const theme = localStorage.getItem('bumply-theme');

    if (theme === 'pink' || theme === 'blue' || theme === 'light') {
      document.documentElement.dataset.theme = theme;
    } else {
      document.documentElement.dataset.theme = 'pink';
    }
  } catch {
    document.documentElement.dataset.theme = 'pink';
  }
`;

export const metadata: Metadata = {
  title: 'Лелека',
  description: 'Лелека — щоденний помічник для майбутніх мам',
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html
      lang="uk"
      className={`${lato.variable} ${comfortaa.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>

      <body>
        <TanStackProvider>
          <AuthProvider>
            <ThemeProvider>
              <AppShell>{children}</AppShell>
            </ThemeProvider>
          </AuthProvider>
        </TanStackProvider>

        <Toaster position="top-right" />
        <div id="modal-root" />
      </body>
    </html>
  );
}
