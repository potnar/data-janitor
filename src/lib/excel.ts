import * as XLSX from 'xlsx'

// Typ dla wiersza danych (klucz-wartość)
export type ExcelRow = Record<string, string | number | boolean | null>

export interface ProcessedFile {
  name: string
  data: ExcelRow[]
  headers: string[]
}

// Funkcja czytająca pojedynczy plik
export const readExcelFile = async (file: File): Promise<ProcessedFile> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      try {
        const data = e.target?.result
        const workbook = XLSX.read(data, { type: 'binary' })

        // Bierzemy pierwszy arkusz
        const firstSheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[firstSheetName]

        // Konwersja na JSON (tablica obiektów)
        const jsonData = XLSX.utils.sheet_to_json<ExcelRow>(worksheet, {
          defval: '',
        })

        // Pobranie nagłówków (kluczy z pierwszego obiektu)
        const headers = jsonData.length > 0 ? Object.keys(jsonData[0]) : []

        resolve({
          name: file.name,
          data: jsonData,
          headers: headers,
        })
      } catch (error) {
        reject(error)
      }
    }

    reader.onerror = (error) => reject(error)
    reader.readAsBinaryString(file)
  })
}

// Funkcja łącząca wiele plików w jeden zbiór danych
// Zakładamy naiwnie, że pliki mają podobne kolumny.
// W przyszłości dodamy mapowanie, teraz robimy sumę wszystkich unikalnych nagłówków.
export const mergeExcelFiles = (
  filesData: ProcessedFile[]
): { headers: string[]; rows: ExcelRow[] } => {
  const allHeaders = new Set<string>()
  const allRows: ExcelRow[] = []

  // 1. Zbierz wszystkie możliwe nagłówki ze wszystkich plików
  filesData.forEach((file) => {
    file.headers.forEach((h) => allHeaders.add(h))

    // Dodajemy dane, opcjonalnie dodając kolumnę "Źródło" (nazwa pliku)
    file.data.forEach((row) => {
      // Dodajemy nazwę pliku, żeby użytkownik wiedział skąd to przyszło
      const rowWithSource = { ...row, _SourceFile: file.name }
      allRows.push(rowWithSource)
    })
  })

  // Dodajemy _SourceFile do nagłówków na początku
  const finalHeaders = ['_SourceFile', ...Array.from(allHeaders)]

  return { headers: finalHeaders, rows: allRows }
}

// Funkcja do pobierania gotowego pliku
export const downloadExcel = (data: ExcelRow[], filename: string) => {
  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Merged Data')
  XLSX.writeFile(workbook, filename)
}
