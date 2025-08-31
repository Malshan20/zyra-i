"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO, TechFlow",
    content:
      "Zyra~i transformed our vision into a cutting-edge AI-powered platform. Their expertise in modern development is unmatched.",
    rating: 5,
    avatar: "/professional-woman-avatar.png",
  },
  {
    name: "Marcus Rodriguez",
    role: "Founder, InnovateLab",
    content:
      "The team's ability to integrate AI seamlessly into our mobile app exceeded all expectations. Truly futuristic solutions.",
    rating: 5,
    avatar: "/professional-man-avatar.png",
  },
  {
    name: "Emily Watson",
    role: "Product Manager, DataSync",
    content:
      "Working with Zyra~i was a game-changer. They delivered a responsive, high-performance web application ahead of schedule.",
    rating: 5,
    avatar: "/professional-woman-avatar-2.png",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900/20 to-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 neon-text">
            Client Testimonials
          </h2>
          <p className="font-exo2 text-lg text-muted-foreground text-pretty">
            Hear what our clients say about their experience working with us.
          </p>
        </div>

        <div className="relative">
          <Card className="bg-card/50 border-border/50 neon-glow">
            <CardContent className="p-8 sm:p-12">
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <blockquote className="font-exo2 text-lg sm:text-xl text-foreground mb-8 text-pretty">
                  "{testimonials[currentIndex].content}"
                </blockquote>

                <div className="flex items-center justify-center gap-4">
                  <img
                    src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                    alt={testimonials[currentIndex].name}
                    className="w-12 h-12 rounded-full border-2 border-primary/30"
                  />
                  <div className="text-left">
                    <div className="font-orbitron font-semibold text-foreground">{testimonials[currentIndex].name}</div>
                    <div className="font-exo2 text-sm text-muted-foreground">{testimonials[currentIndex].role}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 border-primary/50 hover:border-primary hover:bg-primary/10 bg-transparent"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 border-primary/50 hover:border-primary hover:bg-primary/10 bg-transparent"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
