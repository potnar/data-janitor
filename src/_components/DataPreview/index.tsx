'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/_components/ui/table'
import { Card, CardContent, CardHeader, CardTitle } from '@/_components/ui/card'
import { Button } from '@/_components/ui/button'
import { Trash2 } from 'lucide-react'

interface DataPreviewProps {
  data: any[]
  onReset: () => void // Funkcja do "wyczyszczenia" danych
}

export function DataPreview({ data, onReset }: DataPreviewProps) {
  // Zabezpieczenie: jak nie ma danych, nic nie rysuj
  if (!data || data.length === 0) return null

  // 1. Wyciągamy nagłówki z pierwszego wiersza (np. "Imie", "Email", "Telefon")
  const headers = Object.keys(data[0])

  // 2. Bierzemy tylko 5 pierwszych wierszy do podglądu
  const previewRows = data.slice(0, 5)

  return (
    <Card className="w-full border-slate-200 shadow-sm animate-in fade-in slide-in-from-bottom-4">
      <CardHeader className="flex flex-row items-center justify-between border-b border-slate-100 bg-slate-50/50 px-6 py-4">
        <div>
          <CardTitle className="text-lg font-semibold text-slate-800">
            Podgląd danych
          </CardTitle>
          <p className="text-sm text-slate-500">
            Wczytano {data.length} wierszy. Oto pierwsze 5:
          </p>
        </div>

        {/* Przycisk do usuwania pliku */}
        <Button
          variant="destructive"
          size="sm"
          onClick={onReset}
          className="gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Usuń plik
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50 hover:bg-slate-50">
                {headers.map((header) => (
                  <TableHead
                    key={header}
                    className="font-bold text-slate-700 whitespace-nowrap"
                  >
                    {header}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {previewRows.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {headers.map((header) => (
                    <TableCell
                      key={`${rowIndex}-${header}`}
                      className="whitespace-nowrap"
                    >
                      {/* Czasami komórka może być pusta lub być liczbą */}
                      {row[header]?.toString() || (
                        <span className="text-slate-300 italic">brak</span>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="p-4 text-center bg-slate-50/30 border-t border-slate-100 text-xs text-slate-400">
          To tylko podgląd. Wszystkie {data.length} wierszy jest gotowych do
          obróbki.
        </div>
      </CardContent>
    </Card>
  )
}
