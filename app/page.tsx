import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Experience from "@/components/Experience"
import Projects from "@/components/Projects"
import Skills from "@/components/Skills"
import Achievements from "@/components/Achievements"
import Contact from "@/components/Contact"
import SectionDivider from "@/components/SectionDivider"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-zinc-950 overflow-x-hidden">
      <Navbar />
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Achievements />
      <SectionDivider />
      <Contact />
    </main>
  )
}
