"use client"

import { useEffect, useState } from "react"

interface HeroProps {
  setActiveSection: (section: string) => void
}

export default function Hero({ setActiveSection }: HeroProps) {
  const [displayText, setDisplayText] = useState("")
  const fullText = "Computer Engineer"
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (index < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayText(fullText.slice(0, index + 1))
        setIndex(index + 1)
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [index])

  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-4 relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl opacity-20 animate-float" />
      <div
        className="absolute bottom-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl opacity-20 animate-float"
        style={{ animationDelay: "1s" }}
      />

      <div className="max-w-4xl mx-auto text-center z-10 animate-slide-in-left">
        <div className="mb-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Asegid Leweyehu
          </h1>
          <p className="text-2xl md:text-3xl text-primary font-semibold h-12">
            {displayText}
            <span className="animate-pulse">|</span>
          </p>
        </div>

        <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
          Recent graduate with expertise in networking, system administration, and IT infrastructure. Passionate about
          implementing cutting-edge technologies and solving complex technical challenges.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => setActiveSection("projects")}
            className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105"
          >
            View My Work
          </button>
          <button
            onClick={() => setActiveSection("contact")}
            className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all duration-300"
          >
            Get In Touch
          </button>
        </div>

        {/* Contact info */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center text-sm text-foreground/70">
          <a href="tel:+251912630918" className="hover:text-primary transition-colors">
            📱 +251 912 630 918
          </a>
          <a href="mailto:asselove4@gmail.com" className="hover:text-primary transition-colors">
            ✉️ asselove4@gmail.com
          </a>
          <span>🇪🇹 Ethiopian</span>
        </div>
      </div>
    </section>
  )
}
