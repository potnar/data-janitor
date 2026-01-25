'use client'

import * as XLSX from 'xlsx'
import { useState } from 'react'
import { FileUploader } from '@/_components/FileUploader'
import { ColumnMapper } from '@/_components/ColumnMapper'
import { Card, CardContent, CardHeader, CardTitle } from '@/_components/ui/card'
import { Button } from '@/_components/ui/button'
import { Badge } from '@/_components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/_components/ui/dialog'
import { Input } from '@/_components/ui/input'
import { Label } from '@/_components/ui/label'
import {
  Database,
  FileInput,
  ArrowRight,
  Trash2,
  Lock,
  Download,
  PartyPopper,
  Heart,
  Coffee,
  FileSignature,
} from 'lucide-react'

export function DataJanitorApp() {
  // --- STAN APLIKACJI ---
  const [masterData, setMasterData] = useState<any[]>([])
  const [sourceData, setSourceData] = useState<any[]>([])
  const [step, setStep] = useState<'UPLOAD' | 'MAPPING' | 'FINISHED'>('UPLOAD')
  const [finalMergedData, setFinalMergedData] = useState<any[]>([])
  const [exportFileName, setExportFileName] = useState('Moja_Baza_Scalona')

  // PAYWALL STATE
  const [isPaywallOpen, setIsPaywallOpen] = useState(false)
  const [accessCode, setAccessCode] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const SECRET_CODE = 'START100'

  // --- OBSŁUGA DANYCH ---
  const handleMasterLoad = (data: any[]) => setMasterData(data)
  const handleSourceLoad = (data: any[]) => setSourceData(data)

  const handleReset = () => {
    setMasterData([])
    setSourceData([])
    setFinalMergedData([])
    setStep('UPLOAD')
    setAccessCode('')
    setExportFileName('Moja_Baza_Scalona')
    setIsUnlocked(false)
    setIsPaywallOpen(false)
  }

  const handleMappingComplete = (finalMapping: Record<string, string>) => {
    if (masterData.length === 0) return
    const masterHeaders = Object.keys(masterData[0])
    const newRows = sourceData.map((sourceRow) => {
      const newRow: Record<string, any> = {}
      masterHeaders.forEach((masterKey) => {
        const sourceKey = finalMapping[masterKey]
        if (sourceKey && sourceKey !== 'ignore_this_column') {
          newRow[masterKey] = sourceRow[sourceKey]
        } else {
          newRow[masterKey] = ''
        }
      })
      return newRow
    })
    const merged = [...masterData, ...newRows]
    setFinalMergedData(merged)
    setStep('FINISHED')
    setIsPaywallOpen(true)
  }

  const handleUnlock = () => {
    if (accessCode.trim().toUpperCase() === SECRET_CODE) {
      setIsUnlocked(true)
      setIsPaywallOpen(false)
      alert('Kod poprawny! Dziękuję za uczciwość i wsparcie.')
    } else {
      alert('Kod nieprawidłowy. Spójrz na dół okienka :)')
    }
  }

  const handleDownload = () => {
    const worksheet = XLSX.utils.json_to_sheet(finalMergedData)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Zaktualizowana Baza')
    const safeName = exportFileName.trim() || 'Wynik_DataJanitor'
    XLSX.writeFile(workbook, `${safeName}.xlsx`)
  }

  // --- WIDOKI ---
  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative">
      {/* 1. UPLOAD */}
      {step === 'UPLOAD' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card
            className={`border-2 transition-all ${masterData.length > 0 ? 'border-green-500 bg-green-50/20' : 'border-slate-200'}`}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" /> Baza Główna
              </CardTitle>
            </CardHeader>
            <CardContent>
              {masterData.length === 0 ? (
                <FileUploader onDataLoaded={handleMasterLoad} />
              ) : (
                <div className="text-center">
                  <Badge variant="outline" className="bg-green-100 mb-2">
                    Gotowe ({masterData.length})
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setMasterData([])}
                    className="text-red-400 block mx-auto"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    ZMIEŃ
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
          <Card
            className={`border-2 transition-all ${sourceData.length > 0 ? 'border-blue-500 bg-blue-50/20' : 'border-slate-200'}`}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileInput className="w-5 h-5" /> Nowe Dane
              </CardTitle>
            </CardHeader>
            <CardContent>
              {sourceData.length === 0 ? (
                <FileUploader onDataLoaded={handleSourceLoad} />
              ) : (
                <div className="text-center">
                  <Badge variant="outline" className="bg-blue-100 mb-2">
                    Gotowe ({sourceData.length})
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSourceData([])}
                    className="text-red-400 block mx-auto"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    ZMIEŃ
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
          <div className="col-span-1 md:col-span-2 flex justify-center mt-4">
            <Button
              size="lg"
              disabled={!masterData.length || !sourceData.length}
              onClick={() => setStep('MAPPING')}
              className="w-full md:w-auto px-8"
            >
              Dalej <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      )}

      {/* 2. MAPPING */}
      {step === 'MAPPING' && (
        <div className="space-y-4">
          <Button variant="ghost" onClick={() => setStep('UPLOAD')}>
            ← Wróć
          </Button>
          <ColumnMapper
            masterData={masterData}
            sourceData={sourceData}
            onCancel={() => setStep('UPLOAD')}
            onMappingComplete={handleMappingComplete}
          />
        </div>
      )}

      {/* 3. FINISHED */}
      {step === 'FINISHED' && (
        <Card className="border-green-500 bg-green-50 text-center py-12 shadow-lg">
          <CardContent className="space-y-8">
            <div className="flex justify-center">
              <PartyPopper className="w-16 h-16 text-green-600 animate-bounce" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-green-800 mb-2">
                Gotowe!
              </h2>
              <p className="text-green-700">
                Pliki połączone. Baza ma teraz <b>{finalMergedData.length}</b>{' '}
                wierszy.
              </p>
            </div>

            {isUnlocked ? (
              <div className="max-w-sm mx-auto bg-white p-6 rounded-xl shadow-md border border-green-100 space-y-4">
                <div className="text-left space-y-2">
                  <Label
                    htmlFor="filename"
                    className="text-slate-600 flex items-center gap-2"
                  >
                    <FileSignature className="w-4 h-4" /> Nazwij plik:
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="filename"
                      value={exportFileName}
                      onChange={(e) => setExportFileName(e.target.value)}
                      className="font-medium text-slate-800"
                    />
                    <span className="text-slate-400 font-bold bg-slate-100 px-3 py-2 rounded-md border border-slate-200">
                      .xlsx
                    </span>
                  </div>
                </div>
                <Button
                  onClick={handleDownload}
                  size="lg"
                  className="w-full bg-green-600 hover:bg-green-700 text-lg h-14 shadow-lg animate-pulse"
                >
                  <Download className="w-6 h-6 mr-2" /> POBIERZ
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-slate-500">
                  Wynik jest gotowy, ale zablokowany.
                </p>
                <Button
                  onClick={() => setIsPaywallOpen(true)}
                  size="lg"
                  variant="outline"
                  className="border-green-600 text-green-700 bg-white hover:bg-green-50"
                >
                  <Lock className="w-4 h-4 mr-2" /> Odblokuj pobieranie
                </Button>
              </div>
            )}
            <div className="pt-4">
              <Button
                variant="link"
                onClick={handleReset}
                className="text-slate-400"
              >
                Zacznij od nowa
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 🔥 MODAL "WYBÓR WSPARCIA" 🔥 */}
      <Dialog open={isPaywallOpen} onOpenChange={setIsPaywallOpen}>
        <DialogContent className="sm:max-w-xl text-center">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-slate-900 pb-2">
              Wybierz, jak chcesz podziękować 🙌
            </DialogTitle>
            <DialogDescription className="text-slate-600">
              Udostępniam to narzędzie w modelu zaufania. <br />
              Wybierz jedną z dwóch opcji, aby otrzymać kod dostępu.
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
            {/* OPCJA 1: KAWA (TWOJE KONTO) */}
            <a
              href="https://buycoffee.to/potnar?amount=15"
              target="_blank"
              className="group relative block h-full"
            >
              <div className="h-full border-2 border-yellow-400 bg-yellow-50 rounded-xl p-5 hover:bg-yellow-100 hover:scale-[1.02] transition-all flex flex-col items-center justify-between">
                <div className="bg-yellow-200 p-3 rounded-full mb-3 group-hover:rotate-12 transition-transform">
                  <Coffee className="w-8 h-8 text-yellow-800" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-yellow-900 text-lg">
                    Postaw mi Kawę
                  </h3>
                  <p className="text-xs text-yellow-800">15 PLN</p>
                </div>
                <p className="text-xs text-slate-500 mt-4 leading-tight">
                  Wspierasz rozwój aplikacji i moje nocne kodowanie.
                </p>
                <Button className="w-full mt-4 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold">
                  Wybieram Kawę
                </Button>
              </div>
            </a>

            {/* OPCJA 2: ZBIÓRKA (MARATON) */}
            <a
              href="https://rejestracja.maratonwarszawski.com/pl/fundraising/78340dd5-a8e8-4540-8852-2222942ed145"
              target="_blank"
              className="group relative block h-full"
            >
              <div className="h-full border-2 border-red-400 bg-red-50 rounded-xl p-5 hover:bg-red-100 hover:scale-[1.02] transition-all flex flex-col items-center justify-between">
                <div className="bg-red-200 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                  <Heart className="w-8 h-8 text-red-600 fill-red-600" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-red-900 text-lg">
                    Charytatywnie
                  </h3>
                  <p className="text-xs text-red-800">Dowolna kwota</p>
                </div>
                <p className="text-xs text-slate-500 mt-4 leading-tight">
                  Wspierasz moją zbiórkę na Maraton Warszawski.
                </p>
                <Button className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white font-bold">
                  Wspieram Cel
                </Button>
              </div>
            </a>
          </div>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Odbiór kodu
              </span>
            </div>
          </div>

          <div className="text-center space-y-4">
            <p className="text-sm text-slate-500">
              Po dokonaniu wpłaty (na kawę lub zbiórkę), skopiuj ten kod:
            </p>
            <div className="bg-slate-100 border border-slate-200 p-2 rounded-lg inline-block mx-auto">
              <code className="text-xl font-mono font-bold tracking-widest text-slate-900 select-all">
                START100
              </code>
            </div>

            <div className="flex gap-2 max-w-xs mx-auto">
              <Input
                id="code"
                placeholder="Wpisz kod tutaj"
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value)}
                className="text-lg tracking-widest uppercase text-center"
              />
              <Button type="submit" onClick={handleUnlock}>
                ODBLOKUJ
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
