"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Brain, Smartphone, Globe, Zap } from "lucide-react"

const services = [
  {
    icon: Brain,
    title: "AI Integration",
    description:
      "Seamlessly integrate cutting-edge AI capabilities into your applications for enhanced user experiences.",
    color: "text-blue-400",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Modern, responsive web applications built with the latest technologies and best practices.",
    color: "text-green-400",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications that deliver exceptional performance.",
    color: "text-purple-400",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Lightning-fast applications optimized for speed, scalability, and user engagement.",
    color: "text-yellow-400",
  },
]

export function ServicesPreview() {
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

    const cards = sectionRef.current?.querySelectorAll(".service-card")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-slate-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 neon-text">Our Services</h2>
          <p className="font-exo2 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Comprehensive digital solutions powered by artificial intelligence and modern development practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="service-card group bg-card/50 border-border/50 hover:border-primary/50 transition-all duration-300 hover:neon-glow translate-y-8"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <service.icon
                    className={`w-12 h-12 ${service.color} group-hover:scale-110 transition-transform duration-300`}
                  />
                </div>
                <h3 className="font-orbitron text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
                <p className="font-exo2 text-muted-foreground text-sm mb-4 text-pretty">{service.description}</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:text-primary-foreground hover:bg-primary"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <style jsx>{`
        .animate-in {
          animation: slideInUp 0.6s ease-out forwards;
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
