import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'FarmChain - Connecting Farmers & Buyers for a Fairer Future',
  description: 'A transparent, trust-first digital marketplace for the agricultural sector empowering farmers across India.',
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#375A0A',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}