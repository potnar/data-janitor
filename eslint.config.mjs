// 1. Importujemy funkcje pomocnicze z samego ESLinta, żeby mieć podpowiadanie typów (defineConfig) i obsługę ignorowania plików (globalIgnores)
import { defineConfig, globalIgnores } from "eslint/config";

// 2. Importujemy gotowy zestaw reguł Next.js dotyczący wydajności (Core Web Vitals)
import nextVitals from "eslint-config-next/core-web-vitals";

// 3. Importujemy gotowy zestaw reguł Next.js dla TypeScriptu (sprawdzanie typów)
import nextTs from "eslint-config-next/typescript";

// 4. Importujemy konfigurację Prettiera. To jest ten "wyłącznik", który dezaktywuje reguły formatowania w ESLincie
import eslintConfigPrettier from "eslint-config-prettier";

// 5. Definiujemy główną tablicę konfiguracji. ESLint czyta ją od góry do dołu.
const eslintConfig = defineConfig([
  // 6. "Rozsypujemy" (...) reguły Core Web Vitals do naszej konfiguracji
  ...nextVitals,

  // 7. "Rozsypujemy" (...) reguły TypeScriptowe
  ...nextTs,

  // 8. WAŻNE: Dodajemy Prettiera. Musi być PO innych konfiguracjach (Next.js),
  // żeby mógł nadpisać (wyłączyć) ich reguły dotyczące formatowania.
  eslintConfigPrettier,

  // 9. Definiujemy, które pliki i foldery ESLint ma całkowicie ignorować
  globalIgnores([
    // Ignoruj folder budowania Next.js (tam jest kod wygenerowany, nie nasz)
    ".next/**",
    // Ignoruj folder wyjściowy statycznego eksportu
    "out/**",
    // Ignoruj ogólny folder budowania
    "build/**",
    // Ignoruj plik definicji typów generowany przez Next.js
    "next-env.d.ts",
  ]),
]);

// 10. Eksportujemy gotową konfigurację, żeby ESLint mógł jej użyć
export default eslintConfig;