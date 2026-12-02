export default function Nav({ lang, setLang, t }) {
  const base = "rounded-full px-2.5 py-0.5 font-mono text-[11px] transition-colors"
  const on = `${base} bg-ink text-paper`
  const off = `${base} text-ink hover:text-denim`

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-rule/60 bg-paper/50 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3 md:px-14">
        <a href="#accueil" className="font-mono text-xs text-ink">
          nas.dev
        </a>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#about" className="font-mono text-xs text-ink hover:text-denim">
            {t.nav.about}
          </a>
          <a href="#projects" className="font-mono text-xs text-ink hover:text-denim">
            {t.nav.projects}
          </a>
          <a href="#contact" className="font-mono text-xs text-ink hover:text-denim">
            {t.nav.contact}
          </a>

          <div className="flex items-center gap-0.5 rounded-full border border-rule/70 p-0.5">
            <button
              type="button"
              onClick={() => setLang("fr")}
              aria-pressed={lang === "fr"}
              className={lang === "fr" ? on : off}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={lang === "en" ? on : off}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}