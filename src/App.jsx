import Hero from "./components/Hero"
import About from "./components/About"
import Projects from "./components/Projects"

export default function App() {
  return (
    <div className="bg-paper bg-grid text-ink">
      <Hero />
      <About />
      <Projects />
    </div>
  )
}