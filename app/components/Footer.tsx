export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-bold gradient-text text-lg">e-Portofoliu TICE</p>
            <p className="text-white/40 text-sm mt-1">Program de Master · Educație Digitală</p>
          </div>

          {/* License */}
          <div className="flex flex-col items-center gap-2">
            <a
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 glass rounded-full px-5 py-2.5 text-sm text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
                <text x="12" y="16" textAnchor="middle" fontSize="10" fill="currentColor">CC</text>
              </svg>
              CC BY-NC-SA 4.0
            </a>
            <p className="text-white/30 text-xs text-center">
              Conținut disponibil sub Licența Creative Commons — atribuire, necomercial, distribuire în aceleași condiții
            </p>
          </div>

          {/* Year */}
          <div className="text-white/30 text-sm text-center md:text-right">
            <p>© {year} Agamyrat</p>
            <p className="mt-1">Construit cu Next.js & Tailwind CSS</p>
          </div>
        </div>

        <div className="section-divider mt-8 mb-6" />

        <p className="text-center text-white/20 text-xs">
          Portofoliu realizat în cadrul programului TICE · Practică Profesională
        </p>

      </div>
    </footer>
  );
}
