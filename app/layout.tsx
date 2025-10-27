import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });


export const metadata: Metadata = {
  title: 'Asegid',
  description: 'Learn about me.',
  generator: 'Next.js',
  applicationName: 'Asegid Portfolio',
  icons: {
    icon: '/favicon.ico',
  },
  robots: {
    index: true,
    follow: true,
  },
  // seo meta tags
  openGraph: {
    title: 'Asegid',
    description: 'Learn about me.',
    url: 'https://learn-asgid.netlify.app/',
    siteName: 'Asegid Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Asegid Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Asegid',
    description: 'Learn about me.',
    images: ['/og-image.png'],
  },  
  authors: [
    {
      name: 'Asegid Lewoyehu',
    },
    {
      name: 'Yeabsira Yonas',
      url: "https://portfolio-yeabsira.netlify.app/"
    }
  ],
  keywords: [
    
  ],

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
