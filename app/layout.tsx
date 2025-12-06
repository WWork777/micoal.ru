import type { Metadata } from 'next'
import './globals.css'
import Navigation from '../components/Navigation'

export const metadata: Metadata = {
  title: 'Micoal - Системы автоматизации',
  description: 'Специализируемся на разработке под микроконтроллеры, автоматизации теплиц, умных домах и создании ПАК для петрографии коксующихся углей',
  keywords: 'автоматизация, микроконтроллеры, ПАК, петрография, умные теплицы, IoT',
  authors: [{ name: 'Micoal Team' }],
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className="antialiased">
        <Navigation />
        {children}
      </body>
    </html>
  )
} 