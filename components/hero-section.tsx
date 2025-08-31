"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Zap } from "lucide-react"

export function HeroSection() {
  const parallaxRef = useRef<HTMLDivElement>(null)
  const particlesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset
        const rate = scrolled * -0.5
        parallaxRef.current.style.transform = `translateY(${rate}px)`
      }

      if (particlesRef.current) {
        const scrolled = window.pageYOffset
        const rate = scrolled * -0.3
        particlesRef.current.style.transform = `translateY(${rate}px)`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/hero.jpg"
          alt="Modern tech workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px]" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-5 z-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.1) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-30 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-right ml-auto mr-8">
        
        {/* Main Headline */}
        <h1 className="font-orbitron text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
          <span className="text-black font-black">Future-Ready</span>
          <br />
          <span className="text-gray-800">Digital Solutions</span>
        </h1>

        {/* Tagline */}
        <p className="font-exo2 text-lg sm:text-xl lg:text-2xl text-gray-700 mb-8 max-w-2xl ml-auto text-pretty font-medium">
          We craft cutting-edge web and mobile applications powered by artificial intelligence, transforming your vision
          into tomorrow's technology today.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end items-center mb-12">
          <Button size="lg" className="group bg-black text-white hover:bg-gray-800 font-exo2 text-lg px-8 py-4">
            Start Your Project
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <a href="/portfolio">
            <Button
              variant="outline"
              size="lg"
              className="group border-black hover:border-black hover:bg-black/10 font-exo2 text-lg px-8 py-4 bg-white/80 backdrop-blur-sm text-black"
            >
              <Zap className="mr-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
              View Our Work
            </Button>
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl ml-auto">
          <div className="text-center">
            <div className="font-orbitron text-2xl sm:text-3xl font-bold text-black mb-1">50+</div>
            <div className="font-exo2 text-sm text-gray-600 font-medium">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="font-orbitron text-2xl sm:text-3xl font-bold text-black mb-1">100%</div>
            <div className="font-exo2 text-sm text-gray-600 font-medium">AI Integration</div>
          </div>
          <div className="text-center">
            <div className="font-orbitron text-2xl sm:text-3xl font-bold text-black mb-1">24/7</div>
            <div className="font-exo2 text-sm text-gray-600 font-medium">Support</div>
          </div>
          <div className="text-center">
            <div className="font-orbitron text-2xl sm:text-3xl font-bold text-black mb-1">5★</div>
            <div className="font-exo2 text-sm text-gray-600 font-medium">Client Rating</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-30">
        <div className="w-6 h-10 border-2 border-black/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-black rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
