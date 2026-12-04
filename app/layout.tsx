import type { Metadata } from 'next';
import '@fontsource/anton/400.css';
import '@fontsource-variable/inter';
import Script from 'next/script';
import './globals.css';
import { site } from '@/lib/content';
import { personSchema, websiteSchema } from '@/lib/schema';
import Header from '@/components/Header';
import Footer from '@/components/Footer';


export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: { type: 'profile', title: site.title, description: site.description, url: site.url, images: ['/images/kagiso-portrait.png'] },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description },
  robots: { index: true, follow: true }
};

const GA = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([personSchema(), websiteSchema()]) }} />
        <Header />
        <div id="main">{children}</div>
        <Footer />
        {GA && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
