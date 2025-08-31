"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Twitter } from "lucide-react"

const teamMembers = [
  {
    name: "Alex Chen",
    role: "CEO & Co-Founder",
    bio: "Visionary leader with 10+ years in AI and software development. Former tech lead at major Silicon Valley companies.",
    avatar: "/team-alex.png",
    social: {
      github: "#",
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    name: "Sarah Rodriguez",
    role: "CTO & Co-Founder",
    bio: "AI specialist and full-stack architect. PhD in Machine Learning from Stanford, published researcher in AI applications.",
    avatar: "/team-sarah.png",
    social: {
      github: "#",
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    name: "Marcus Johnson",
    role: "Lead Mobile Developer",
    bio: "Mobile development expert with expertise in React Native and Flutter. Former senior developer at top mobile agencies.",
    avatar: "/team-marcus.png",
    social: {
      github: "#",
      linkedin: "#",
      twitter: "#",
    },
  },
  {
    name: "Emily Watson",
    role: "Head of Design",
    bio: "UX/UI design specialist focused on creating intuitive interfaces. Award-winning designer with 8+ years experience.",
    avatar: "/team-emily.png",
    social: {
      github: "#",
      linkedin: "#",
      twitter: "#",
    },
  },
]

export function TeamSection() {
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

    const cards = sectionRef.current?.querySelectorAll(".team-card")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 neon-text">Meet Our Team</h2>
          <p className="font-exo2 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            The brilliant minds behind Zyra~i's innovative solutions. Our diverse team brings together expertise in AI,
            development, and design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={member.name}
              className="team-card group bg-card/50 border-border/50 hover:border-primary/50 transition-all duration-500 hover:neon-glow hover:-translate-y-2 translate-y-8"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4 relative">
                  <img
                    src={member.avatar || "/placeholder.svg?height=120&width=120"}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto border-4 border-primary/30 group-hover:border-primary group-hover:neon-glow transition-all duration-300"
                  />
                  <div className="absolute inset-0 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-all duration-300" />
                </div>
                <h3 className="font-orbitron text-lg font-semibold mb-1 text-foreground">{member.name}</h3>
                <p className="font-exo2 text-primary text-sm mb-3">{member.role}</p>
                <p className="font-exo2 text-muted-foreground text-xs mb-4 text-pretty">{member.bio}</p>
                <div className="flex justify-center gap-2">
                  <Button variant="ghost" size="icon" className="w-8 h-8 hover:text-primary">
                    <Github className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-8 h-8 hover:text-primary">
                    <Linkedin className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-8 h-8 hover:text-primary">
                    <Twitter className="w-4 h-4" />
                  </Button>
                </div>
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
