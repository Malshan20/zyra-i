"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Heart } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Mission",
    description:
      "To revolutionize digital experiences by seamlessly integrating artificial intelligence into web and mobile applications, empowering businesses to achieve unprecedented growth and innovation.",
  },
  {
    icon: Eye,
    title: "Vision",
    description:
      "To be the leading force in AI-integrated development, creating a future where technology and human creativity converge to solve complex challenges and unlock new possibilities.",
  },
  {
    icon: Heart,
    title: "Values",
    description:
      "Innovation, excellence, and collaboration drive everything we do. We believe in pushing boundaries, delivering quality, and building lasting partnerships with our clients.",
  },
]

export function CompanyStory() {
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

    const cards = sectionRef.current?.querySelectorAll(".value-card")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 neon-text">Our Story</h2>
          <p className="font-exo2 text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Founded with a vision to bridge the gap between cutting-edge AI technology and practical business solutions,
            Zyra~i has grown from a small team of passionate developers into a leading force in AI-integrated
            development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <Card
              key={value.title}
              className="value-card bg-card/50 border-border/50 hover:border-primary/50 transition-all duration-500 hover:neon-glow translate-y-8"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <value.icon className="w-16 h-16 text-primary animate-pulse-glow" />
                </div>
                <h3 className="font-orbitron text-2xl font-semibold mb-4 text-foreground">{value.title}</h3>
                <p className="font-exo2 text-muted-foreground text-pretty">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-card/30 to-card/50 rounded-lg p-8 border border-border/50">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-orbitron text-2xl font-semibold mb-4 text-foreground">Why Choose Zyra~i?</h3>
            <p className="font-exo2 text-muted-foreground mb-6 text-pretty">
              We don't just build applications; we craft intelligent solutions that evolve with your business. Our team
              combines deep technical expertise with creative problem-solving to deliver results that exceed
              expectations.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="font-orbitron text-3xl font-bold text-primary mb-2">5+</div>
                <div className="font-exo2 text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="font-orbitron text-3xl font-bold text-primary mb-2">50+</div>
                <div className="font-exo2 text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="font-orbitron text-3xl font-bold text-primary mb-2">100%</div>
                <div className="font-exo2 text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="font-orbitron text-3xl font-bold text-primary mb-2">24/7</div>
                <div className="font-exo2 text-sm text-muted-foreground">Support Available</div>
              </div>
            </div>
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
