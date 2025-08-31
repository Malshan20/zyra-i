"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar } from "lucide-react"

const milestones = [
  {
    year: "2025",
    title: "Company Founded",
    description: "Zyra~i was established with a vision to revolutionize web development through AI integration.",
    icon: Calendar,
    color: "text-blue-400",
  },
]

export function Timeline() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    const items = sectionRef.current?.querySelectorAll(".timeline-item")
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-slate-900/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 neon-text">Our Journey</h2>
          <p className="font-exo2 text-lg text-muted-foreground text-pretty">
            A timeline of innovation, growth, and technological breakthroughs that have shaped our company.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-accent to-primary opacity-30" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={milestone.year}
                className={`timeline-item flex items-center opacity-0 translate-y-8 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                  <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-all duration-300 hover:neon-glow">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        {index % 2 === 0 ? (
                          <>
                            <div className="font-orbitron text-2xl font-bold text-primary">{milestone.year}</div>
                            <milestone.icon className={`w-6 h-6 ${milestone.color}`} />
                          </>
                        ) : (
                          <>
                            <milestone.icon className={`w-6 h-6 ${milestone.color}`} />
                            <div className="font-orbitron text-2xl font-bold text-primary">{milestone.year}</div>
                          </>
                        )}
                      </div>
                      <h3 className="font-orbitron text-xl font-semibold mb-2 text-foreground">{milestone.title}</h3>
                      <p className="font-exo2 text-muted-foreground text-sm text-pretty">{milestone.description}</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Timeline Dot */}
                <div className="relative z-10 w-4 h-4 bg-primary rounded-full border-4 border-background neon-glow" />

                <div className="w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .animate-in {
          animation: slideInUp 0.8s ease-out forwards;
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(2rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  )
}
