import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Footer } from '@/_components/Footer'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Data Janitor | Łączenie plików Excel i Mapowanie Kolumn Online',
  description:
    'Darmowe narzędzie do scalania plików Excel i CSV. Połącz kolumny z różnych plików, napraw polskie znaki i sformatuj dane. 100% prywatności - pliki nie opuszczają Twojej przeglądarki.',
  keywords: [
    'łączenie plików excel',
    'scalanie tabel',
    'mapowanie kolumn excel',
    'excel merge online',
    'naprawa csv polskie znaki',
    'data janitor',
    'excel bez wysyłania plików',
    'bezpieczny konwerter excel',
    'excel merge tool',
    'merge excel files online',
    'fix csv encoding windows-1250',
    'excel column mapper',
    'csv to excel converter',
    'data janitor',
  ],
  authors: [{ name: 'Twój Nick/Imię' }],
  openGraph: {
    title: 'Koniec z ręcznym kopiowaniem w Excelu | Data Janitor',
    description:
      'Połącz dwa różne pliki Excel w 10 sekund. Bezpiecznie w Twojej przeglądarce.',
    // Tu możesz dodać url do obrazka, jeśli masz go gdzieś w sieci
    // images: ['/opengraph-image.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Footer />
      </body>
    </html>
  )
}
