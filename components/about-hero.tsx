"use client"

import { useEffect, useRef } from "react"
import { Sparkles, Target, Eye } from "lucide-react"

export function AboutHero() {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset
        const rate = scrolled * -0.4
        parallaxRef.current.style.transform = `translateY(${rate}px)`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 bg-gradient-to-br from-background via-slate-900/40 to-background"
      />

      {/* Floating Elements */}
      <div className="absolute inset-0">
        <Sparkles className="absolute top-1/4 left-1/4 w-6 h-6 text-primary/40 animate-float" />
        <Target
          className="absolute top-1/3 right-1/3 w-8 h-8 text-accent/30 animate-pulse-glow"
          style={{ animationDelay: "1s" }}
        />
        <Eye
          className="absolute bottom-1/4 left-1/3 w-7 h-7 text-primary/20 animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <h1 className="font-orbitron text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
          <span className="neon-text">About Zyra~i</span>
        </h1>
        <p className="font-exo2 text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
          We are pioneers in AI-integrated development, crafting digital experiences that push the boundaries of what's
          possible in web and mobile technology.
        </p>
      </div>
    </section>
  )
}
