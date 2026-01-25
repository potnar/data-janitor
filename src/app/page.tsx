import { Card, CardContent } from '@/_components/ui/card'
import { DataJanitorApp } from '@/_components/DataJanitorApp'

export default function Home() {
  const handleDataLoaded = (data: any[]) => {
    console.log('DANE Z EXCELA:', data)
    alert(`Wczytano ${data.length} wierszy! Zobacz konsolę (F12).`)
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* 1. NAGŁÓWEK / HERO */}
      <header className="max-w-4xl mx-auto pt-24 pb-16 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-slate-900">
          Data Janitor 🧹
        </h1>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Posprzątaj swoje dane w sekundy. Połącz kolumny, sformatuj i
          eksportuj.
          <span className="block font-medium text-slate-800 mt-2">
            Bezpiecznie. Lokalnie. Bez wysyłania plików.
          </span>
        </p>
      </header>

      {/* 2. GŁÓWNY OBSZAR ROBOCZY */}
      <div className="max-w-3xl mx-auto px-6">
        <Card className="shadow-xl border-slate-200 bg-white">
          <CardContent className="p-10">
            {/* Obszar Uploadu */}
            <DataJanitorApp />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
