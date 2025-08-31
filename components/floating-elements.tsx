"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles, Zap, Code, Cpu } from "lucide-react"

export function FloatingElements() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return

      const elements = containerRef.current.querySelectorAll(".floating-element")
      const { clientX, clientY } = e
      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2

      elements.forEach((element, index) => {
        const speed = (index + 1) * 0.02
        const x = (clientX - centerX) * speed
        const y = (clientY - centerY) * speed
        ;(element as HTMLElement).style.transform = `translate(${x}px, ${y}px)`
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mounted])

  if (!mounted) return null

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <Sparkles className="floating-element absolute top-1/4 left-1/4 w-4 h-4 text-black/20 animate-pulse" />
      <Zap
        className="floating-element absolute top-1/3 right-1/3 w-3 h-3 text-gray-600/30 animate-float"
        style={{ animationDelay: "1s" }}
      />
      <Code
        className="floating-element absolute bottom-1/4 left-1/3 w-5 h-5 text-black/15 animate-pulse"
        style={{ animationDelay: "2s" }}
      />
      <Cpu
        className="floating-element absolute top-1/2 right-1/4 w-3 h-3 text-gray-600/25 animate-float"
        style={{ animationDelay: "0.5s" }}
      />
      <Sparkles
        className="floating-element absolute bottom-1/3 right-1/2 w-4 h-4 text-black/10 animate-pulse"
        style={{ animationDelay: "1.5s" }}
      />
    </div>
  )
}
