'use client'

import { useState, useEffect } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/_components/ui/card'
import { Button } from '@/_components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/_components/ui/select'
import { ArrowRight, Sparkles, LayoutTemplate } from 'lucide-react'
import { Badge } from '@/_components/ui/badge'

interface ColumnMapperProps {
  sourceData: any[] // Dane z faktury/pliku źródłowego
  masterData: any[] // Dane z bazy głównej (żeby pobrać nagłówki)
  onMappingComplete: (mapping: Record<string, string>) => void
  onCancel: () => void
}

export function ColumnMapper({
  sourceData,
  masterData,
  onMappingComplete,
  onCancel,
}: ColumnMapperProps) {
  // 1. Pobieramy nagłówki z obu plików
  const masterHeaders = masterData.length > 0 ? Object.keys(masterData[0]) : []
  const sourceHeaders = sourceData.length > 0 ? Object.keys(sourceData[0]) : []

  // Stan mapowania: { "Kolumna_Master": "Kolumna_Source" }
  const [mapping, setMapping] = useState<Record<string, string>>({})

  // 2. AUTO-MAPOWANIE (Prosta inteligencja na start)
  useEffect(() => {
    const initialMapping: Record<string, string> = {}

    masterHeaders.forEach((mHeader) => {
      // Szukamy w źródle kolumny o podobnej nazwie (ignorujemy wielkość liter i znaki _ - )
      // np. "e_mail" w Master pasuje do "Email" w Source
      const cleanMaster = mHeader.toLowerCase().replace(/[^a-z0-9]/g, '')

      const match = sourceHeaders.find((sHeader) => {
        const cleanSource = sHeader.toLowerCase().replace(/[^a-z0-9]/g, '')
        return (
          cleanSource === cleanMaster ||
          cleanSource.includes(cleanMaster) ||
          cleanMaster.includes(cleanSource)
        )
      })

      if (match) {
        initialMapping[mHeader] = match
      }
    })

    setMapping(initialMapping)
  }, []) // Uruchom tylko raz przy starcie komponentu

  const handleSelectChange = (masterKey: string, sourceValue: string) => {
    setMapping((prev) => ({
      ...prev,
      [masterKey]: sourceValue,
    }))
  }

  return (
    <Card className="w-full border-slate-200 shadow-lg animate-in fade-in slide-in-from-bottom-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <LayoutTemplate className="text-blue-600" />
          Dopasuj Kolumny
        </CardTitle>
        <CardDescription>
          Po lewej Twoje kolumny z Bazy Głównej. Po prawej wybierz pasujące dane
          z nowego pliku.
          <br />
          <span className="flex items-center gap-1 text-blue-600 mt-1">
            <Sparkles className="w-3 h-3" /> System spróbował dopasować je
            automatycznie.
          </span>
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid gap-3">
          {masterHeaders.map((targetCol) => {
            const isMapped = !!mapping[targetCol] // Czy ta kolumna jest już połączona?

            return (
              <div
                key={targetCol}
                className={`grid grid-cols-1 md:grid-cols-2 gap-4 items-center p-4 border rounded-lg transition-colors ${isMapped ? 'bg-green-50/50 border-green-100' : 'bg-slate-50 border-slate-100'}`}
              >
                {/* LEWA STRONA: Cel (Master) */}
                <div className="flex flex-col">
                  <span className="font-bold text-slate-800 flex items-center gap-2">
                    {targetCol}
                    {isMapped && (
                      <Badge
                        variant="secondary"
                        className="text-[10px] h-5 bg-green-100 text-green-700"
                      >
                        OK
                      </Badge>
                    )}
                  </span>
                  <span className="text-xs text-slate-400">
                    Kolumna w Bazie Głównej
                  </span>
                </div>

                {/* PRAWA STRONA: Źródło (Wybór) */}
                <div className="flex items-center gap-2">
                  <ArrowRight className="text-slate-300 w-4 h-4 hidden md:block" />
                  <Select
                    value={mapping[targetCol] || ''}
                    onValueChange={(value) =>
                      handleSelectChange(targetCol, value)
                    }
                  >
                    <SelectTrigger
                      className={`w-full ${isMapped ? 'border-green-300 ring-green-100' : ''}`}
                    >
                      <SelectValue placeholder="-- Pomiń tę kolumnę --" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem
                        value="ignore_this_column"
                        className="text-slate-400 italic"
                      >
                        -- Nie importuj --
                      </SelectItem>
                      {sourceHeaders.map((header) => (
                        <SelectItem key={header} value={header}>
                          {header} (z pliku źródłowego)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t">
          <Button variant="outline" onClick={onCancel}>
            Wróć
          </Button>
          <Button
            onClick={() => onMappingComplete(mapping)}
            className="bg-blue-600 hover:bg-blue-700 w-full md:w-auto"
          >
            Scal dane i Pobierz Excel <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
