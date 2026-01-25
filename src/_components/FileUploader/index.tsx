'use client'

import { useRef, useState } from 'react'
import * as XLSX from 'xlsx'
import { Upload, Loader2, FileSpreadsheet } from 'lucide-react'
import { Button } from '@/_components/ui/button'

interface FileUploaderProps {
  onDataLoaded: (data: any[]) => void
}

export function FileUploader({ onDataLoaded }: FileUploaderProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleTriggerUpload = () => {
    fileInputRef.current?.click()
  }

  const processFile = (file: File) => {
    if (!file) return

    const fileName = file.name.toLowerCase()
    const isCSV = fileName.endsWith('.csv')

    // Walidacja rozszerzenia
    if (!fileName.endsWith('.xlsx') && !fileName.endsWith('.xls') && !isCSV) {
      alert('Proszę wgrać plik Excel (.xlsx, .xls) lub CSV.')
      return
    }

    setIsLoading(true)
    const reader = new FileReader()

    reader.onload = (event) => {
      try {
        const arrayBuffer = event.target?.result as ArrayBuffer
        let workbook

        // --- FIX NA POLSKIE ZNAKI DLA CSV ---
        if (isCSV) {
          // 1. Próbujemy odczytać jako UTF-8 (Standard światowy)
          const utf8Decoder = new TextDecoder('utf-8', { fatal: true })
          let textContent

          try {
            textContent = utf8Decoder.decode(arrayBuffer)
          } catch (e) {
            // 2. Jeśli błąd, to znaczy że są polskie znaki w starym formacie (Windows-1250)
            console.log('Wykryto kodowanie Windows-1250 (polskie znaki legacy)')
            const plDecoder = new TextDecoder('windows-1250')
            textContent = plDecoder.decode(arrayBuffer)
          }

          // Czytamy jako String
          workbook = XLSX.read(textContent, { type: 'string' })
        } else {
          // --- STANDARD DLA XLSX (Tu zawsze jest dobrze) ---
          workbook = XLSX.read(arrayBuffer, { type: 'array' })
        }

        const sheetName = workbook.SheetNames[0]
        const sheet = workbook.Sheets[sheetName]
        const jsonData = XLSX.utils.sheet_to_json(sheet)

        onDataLoaded(jsonData)
      } catch (error) {
        console.error('Błąd Excel:', error)
        alert('Nie udało się odczytać pliku. Sprawdź czy nie jest uszkodzony.')
      } finally {
        setIsLoading(false)
      }
    }

    reader.readAsArrayBuffer(file)
  }

  // --- HANDLERY (Bez zmian) ---
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processFile(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) processFile(file)
  }

  return (
    <div className="w-full">
      <input
        type="file"
        accept=".xlsx, .xls, .csv"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      <div
        onClick={handleTriggerUpload}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-xl p-10 
          flex flex-col items-center justify-center text-center 
          transition-all cursor-pointer group
          ${
            isDragging
              ? 'border-blue-500 bg-blue-50 scale-[1.02] shadow-xl'
              : 'border-slate-200 hover:bg-slate-50 hover:border-blue-400'
          }
        `}
      >
        <div
          className={`
          p-4 rounded-full mb-4 transition-transform duration-300
          ${isDragging ? 'bg-blue-200 scale-110' : 'bg-blue-50 group-hover:scale-110'}
        `}
        >
          {isLoading ? (
            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          ) : isDragging ? (
            <FileSpreadsheet className="w-8 h-8 text-blue-700 animate-bounce" />
          ) : (
            <Upload className="w-8 h-8 text-blue-600" />
          )}
        </div>

        <h3
          className={`text-lg font-semibold mb-2 transition-colors ${isDragging ? 'text-blue-800' : 'text-slate-800'}`}
        >
          {isLoading
            ? 'Przetwarzanie...'
            : isDragging
              ? 'Upuść plik tutaj!'
              : 'Wrzuć plik Excel / CSV'}
        </h3>

        <p className="text-sm text-slate-400 mb-4 max-w-xs mx-auto leading-relaxed">
          {isDragging
            ? 'Tak, ten obszar jest idealny.'
            : 'Przeciągnij i upuść tutaj lub kliknij, aby wybrać z dysku.'}
        </p>

        <Button
          variant={isDragging ? 'default' : 'secondary'}
          className="pointer-events-none"
        >
          {isDragging ? 'Upuść teraz' : 'Wybierz plik'}
        </Button>
      </div>
    </div>
  )
}
