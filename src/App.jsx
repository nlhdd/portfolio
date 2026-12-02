import { useState } from "react"
import { translations } from "./data/translations"
import Nav from "./components/Nav"
import Hero from "./components/Hero"
import About from "./components/About"
import Projects from "./components/Projects"
import Footer from "./components/Footer"

export default function App() {
  const [lang, setLang] = useState("fr")
  const t = translations[lang]

  return (
    <div className="bg-paper bg-grid text-ink">
      <Nav lang={lang} setLang={setLang} t={t} />
      <Hero t={t} />
      <About t={t} />
      <Projects t={t} lang={lang} />
      <Footer t={t} />
    </div>
  )
}