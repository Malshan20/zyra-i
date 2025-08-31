"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Clock, Calendar, MessageCircle } from "lucide-react"

export function ContactInfo() {
  const mapRef = useRef<HTMLDivElement>(null)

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

    const cards = document.querySelectorAll(".contact-card")
    cards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="space-y-8">
      {/* Contact Information */}
      <Card className="contact-card bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300 translate-y-8">
        <CardContent className="p-8">
          <h3 className="font-orbitron text-2xl font-bold mb-6 text-foreground neon-text">Contact Information</h3>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-exo2 text-sm text-muted-foreground">Email</p>
                <p className="font-exo2 text-foreground">hello@zyrai.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-exo2 text-sm text-muted-foreground">Phone</p>
                <p className="font-exo2 text-foreground">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-exo2 text-sm text-muted-foreground">Address</p>
                <p className="font-exo2 text-foreground">
                  123 Innovation Drive
                  <br />
                  San Francisco, CA 94105
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-exo2 text-sm text-muted-foreground">Business Hours</p>
                <p className="font-exo2 text-foreground">Mon - Fri: 9:00 AM - 6:00 PM PST</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card
        className="contact-card bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300 translate-y-8"
        style={{ animationDelay: "0.1s" }}
      >
        <CardContent className="p-8">
          <h3 className="font-orbitron text-xl font-bold mb-4 text-foreground">Quick Actions</h3>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start border-primary/50 hover:border-primary hover:bg-primary/10 bg-transparent"
            >
              <Calendar className="w-4 h-4 mr-3" />
              Schedule a Consultation
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start border-primary/50 hover:border-primary hover:bg-primary/10 bg-transparent"
            >
              <MessageCircle className="w-4 h-4 mr-3" />
              Live Chat Support
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Map */}
      <Card
        className="contact-card bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300 translate-y-8"
        style={{ animationDelay: "0.2s" }}
      >
        <CardContent className="p-0">
          <div
            ref={mapRef}
            className="h-64 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center"
          >
            <div className="text-center">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-2 animate-pulse-glow" />
              <p className="font-exo2 text-foreground font-semibold">San Francisco, CA</p>
              <p className="font-exo2 text-muted-foreground text-sm">Interactive map coming soon</p>
            </div>
          </div>
        </CardContent>
      </Card>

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
    </div>
  )
}
