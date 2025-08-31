"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Brain, Globe, Smartphone, Zap, Database, Shield, Palette, BarChart } from "lucide-react"

const services = [
  {
    icon: Brain,
    title: "AI Integration",
    description:
      "Transform your applications with machine learning, natural language processing, and intelligent automation.",
    features: ["Machine Learning Models", "Natural Language Processing", "Computer Vision", "Predictive Analytics"],
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Modern, responsive web applications built with cutting-edge frameworks and best practices.",
    features: ["React & Next.js", "Progressive Web Apps", "E-commerce Solutions", "API Development"],
    color: "from-green-500/20 to-emerald-500/20",
    iconColor: "text-green-400",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
    features: ["iOS & Android Apps", "React Native", "Flutter Development", "App Store Optimization"],
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description: "Lightning-fast applications optimized for speed, scalability, and user engagement.",
    features: ["Code Optimization", "Database Tuning", "CDN Integration", "Load Balancing"],
    color: "from-yellow-500/20 to-orange-500/20",
    iconColor: "text-yellow-400",
  },
  {
    icon: Database,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and deployment strategies for modern applications.",
    features: ["AWS & Azure", "Serverless Architecture", "Container Orchestration", "Auto-scaling"],
    color: "from-indigo-500/20 to-blue-500/20",
    iconColor: "text-indigo-400",
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    description: "Robust security measures and compliance frameworks to protect your digital assets.",
    features: ["Data Encryption", "GDPR Compliance", "Security Audits", "Penetration Testing"],
    color: "from-red-500/20 to-rose-500/20",
    iconColor: "text-red-400",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Intuitive and visually stunning interfaces that enhance user engagement and satisfaction.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    color: "from-pink-500/20 to-purple-500/20",
    iconColor: "text-pink-400",
  },
  {
    icon: BarChart,
    title: "Analytics & Insights",
    description: "Data-driven insights and analytics to optimize performance and user behavior.",
    features: ["User Analytics", "Performance Monitoring", "A/B Testing", "Business Intelligence"],
    color: "from-teal-500/20 to-green-500/20",
    iconColor: "text-teal-400",
  },
]

export function ServiceCards() {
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
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className={`service-card group bg-gradient-to-br ${service.color} border-border/50 hover:border-primary/50 transition-all duration-500 hover:neon-glow hover:-translate-y-2 hover:rotate-1 translate-y-8 cursor-pointer`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="mb-4 flex justify-center">
                  <service.icon
                    className={`w-12 h-12 ${service.iconColor} group-hover:scale-110 group-hover:animate-pulse-glow transition-all duration-300`}
                  />
                </div>
                <h3 className="font-orbitron text-lg font-semibold mb-3 text-foreground text-center">
                  {service.title}
                </h3>
                <p className="font-exo2 text-muted-foreground text-sm mb-4 text-center text-pretty">
                  {service.description}
                </p>
                <ul className="space-y-1 mb-4">
                  {service.features.map((feature) => (
                    <li key={feature} className="font-exo2 text-xs text-muted-foreground flex items-center">
                      <div className="w-1 h-1 bg-primary rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-primary hover:text-primary-foreground hover:bg-primary group-hover:neon-glow"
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
