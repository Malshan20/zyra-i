"use client"

import { useEffect, useState } from "react"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => setIsLoading(false), 500)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 100)

    return () => clearInterval(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="font-orbitron text-4xl font-bold neon-text animate-glow-pulse">Zyra~i</h1>
          <p className="font-exo2 text-muted-foreground mt-2">Loading futuristic experience...</p>
        </div>

        <div className="w-64 h-2 bg-muted/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 ease-out neon-glow"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        <div className="mt-4 font-orbitron text-sm text-primary">{Math.round(Math.min(progress, 100))}%</div>
      </div>
    </div>
  )
}
