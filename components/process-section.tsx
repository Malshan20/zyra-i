"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Lightbulb, Code, Rocket } from "lucide-react"

const processSteps = [
  {
    icon: Search,
    title: "Discovery",
    description: "We analyze your requirements and understand your vision to create the perfect solution.",
    step: "01",
  },
  {
    icon: Lightbulb,
    title: "Strategy",
    description: "Our team develops a comprehensive strategy tailored to your specific needs and goals.",
    step: "02",
  },
  {
    icon: Code,
    title: "Development",
    description: "We build your solution using cutting-edge technologies and best development practices.",
    step: "03",
  },
  {
    icon: Rocket,
    title: "Launch",
    description: "We deploy your application and provide ongoing support to ensure optimal performance.",
    step: "04",
  },
]

export function ProcessSection() {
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

    const steps = sectionRef.current?.querySelectorAll(".process-step")
    steps?.forEach((step) => observer.observe(step))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-slate-900/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 neon-text">Our Process</h2>
          <p className="font-exo2 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A streamlined approach that ensures your project is delivered on time, within budget, and exceeds
            expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div
              key={step.title}
              className="process-step opacity-0 translate-y-8 relative"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <Card className="bg-card/50 border-border/50 hover:border-primary/50 transition-all duration-300 hover:neon-glow h-full">
                <CardContent className="p-6 text-center relative">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center font-orbitron text-sm font-bold text-primary-foreground neon-glow">
                      {step.step}
                    </div>
                  </div>
                  <div className="mt-4 mb-4 flex justify-center">
                    <step.icon className="w-12 h-12 text-primary animate-pulse-glow" />
                  </div>
                  <h3 className="font-orbitron text-xl font-semibold mb-3 text-foreground">{step.title}</h3>
                  <p className="font-exo2 text-muted-foreground text-sm text-pretty">{step.description}</p>
                </CardContent>
              </Card>
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-transparent" />
              )}
            </div>
          ))}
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
