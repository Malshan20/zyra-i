"use client"

import { useEffect, useRef, useState } from "react"

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!glowRef.current) return

      glowRef.current.style.left = `${e.clientX}px`
      glowRef.current.style.top = `${e.clientY}px`
    }

    const handleMouseEnter = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = "1"
      }
    }

    const handleMouseLeave = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = "0"
      }
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseenter", handleMouseEnter)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseenter", handleMouseEnter)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [mounted])

  if (!mounted) return null

  return (
    <div
      ref={glowRef}
      className="fixed w-96 h-96 pointer-events-none z-0 opacity-0 transition-opacity duration-300"
      style={{
        background: "radial-gradient(circle, rgba(0, 0, 0, 0.05) 0%, transparent 70%)",
        transform: "translate(-50%, -50%)",
      }}
    />
  )
}
