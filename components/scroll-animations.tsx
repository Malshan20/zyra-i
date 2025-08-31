"use client"

import { useEffect, useState } from "react"

export function ScrollAnimations() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in-up")
          entry.target.classList.remove("opacity-0", "translate-y-8")
        }
      })
    }, observerOptions)

    const timeoutId = setTimeout(() => {
      const animatedElements = document.querySelectorAll(
        ".scroll-animate, .service-card, .timeline-item, .team-card, .project-card, .contact-card, .value-card, .process-step",
      )

      animatedElements.forEach((el) => {
        el.classList.add("opacity-0", "translate-y-8", "transition-all", "duration-700", "ease-out")
        observer.observe(el)
      })
    }, 100)

    return () => {
      clearTimeout(timeoutId)
      observer.disconnect()
    }
  }, [mounted])

  if (!mounted) return null

  return null
}
