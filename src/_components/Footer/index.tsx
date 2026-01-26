import { Heart, Coffee, Linkedin, Globe } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-20 pt-12 pb-8">
      <div className="max-w-4xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* KOLUMNA 1: MARKA */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
              🧹 Data Janitor
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Darmowe narzędzie open-source stworzone, aby zaoszczędzić Twój
              czas. Prywatne, bezpieczne i działające lokalnie w Twojej
              przeglądarce.
            </p>
          </div>

          {/* KOLUMNA 2: LINKI */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900">Linki & Wsparcie</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a
                  href="https://rejestracja.maratonwarszawski.com/pl/fundraising/78340dd5-a8e8-4540-8852-2222942ed145"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-red-600 flex items-center gap-2 transition-colors"
                >
                  <Heart className="w-4 h-4" /> Zbiórka na Maraton
                </a>
              </li>
              <li>
                <a
                  href="https://buycoffee.to/potnar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-yellow-600 flex items-center gap-2 transition-colors"
                >
                  <Coffee className="w-4 h-4" /> Postaw kawę
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/twoj-profil" // PAMIĘTAJ O PODMIANIE!
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 flex items-center gap-2 transition-colors"
                >
                  <Linkedin className="w-4 h-4" /> Twój LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* KOLUMNA 3: SEO (PL + EN Keywords) */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900">O narzędziu</h4>
            <p className="text-xs text-slate-500 leading-relaxed text-justify mb-2">
              <strong>Data Janitor</strong> to bezpieczny sposób na
              <span className="text-slate-700 font-medium">
                {' '}
                łączenie plików Excel online
              </span>
              . Naprawia polskie znaki w CSV (Windows-1250) i pozwala mapować
              kolumny bez wysyłania danych na serwer.
            </p>

            {/* NOWE: Sekcja dla korpo-szukających */}
            <div className="pt-2 border-t border-slate-200">
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">
                Also works as:
              </p>
              <p className="text-xs text-slate-500 italic">
                Excel Merge Tool, CSV to Excel Converter, Column Mapping Online,
                Fix CSV Encoding, Secure Data Merger.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© 2024 Data Janitor. Open Source (MIT).</p>
          <div className="flex items-center gap-2">
            <Globe className="w-3 h-3" />
            <span>Made in Warsaw 🇵🇱</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
