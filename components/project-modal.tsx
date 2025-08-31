"use client"

import { useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, ExternalLink, Github, Calendar, Users } from "lucide-react"

interface Project {
  id: number
  title: string
  description: string
  category: string
  image: string
  technologies: string[]
  liveUrl: string
  githubUrl: string
  featured: boolean
}

interface ProjectModalProps {
  project: Project
  isOpen: boolean
  onClose: () => void
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    document.addEventListener("keydown", handleEscape)
    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <Card className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card border-primary/30 neon-glow animate-in">
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 hover:bg-destructive/20 hover:text-destructive"
        >
          <X className="w-5 h-5" />
        </Button>

        <CardContent className="p-0">
          {/* Project Image */}
          <div className="relative h-64 md:h-80 overflow-hidden">
            <img
              src={project.image || "/placeholder.svg?height=400&width=800"}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>

          <div className="p-8">
            {/* Project Header */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                {project.category}
              </Badge>
              {project.featured && (
                <Badge variant="outline" className="border-accent/50 text-accent">
                  Featured Project
                </Badge>
              )}
            </div>

            <h2 className="font-orbitron text-3xl font-bold mb-4 text-foreground neon-text">{project.title}</h2>

            <p className="font-exo2 text-lg text-muted-foreground mb-6 text-pretty">{project.description}</p>

            {/* Project Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="font-orbitron text-xl font-semibold mb-3 text-foreground">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/30 font-exo2"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-orbitron text-xl font-semibold mb-3 text-foreground">Project Info</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground font-exo2">
                    <Calendar className="w-4 h-4" />
                    <span>Completed: 2025</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground font-exo2">
                    <Users className="w-4 h-4" />
                    <span>Team Size: 4 developers</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Extended Description */}
            <div className="mb-8">
              <h3 className="font-orbitron text-xl font-semibold mb-3 text-foreground">Project Overview</h3>
              <p className="font-exo2 text-muted-foreground text-pretty">
                This project represents a significant milestone in our portfolio, showcasing advanced AI integration and
                modern development practices. We implemented cutting-edge technologies to deliver a solution that not
                only meets current requirements but is also future-ready and scalable.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="neon-glow hover:animate-pulse-glow font-exo2">
                <ExternalLink className="w-5 h-5 mr-2" />
                View Live Project
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary/50 hover:border-primary hover:bg-primary/10 font-exo2 bg-transparent"
              >
                <Github className="w-5 h-5 mr-2" />
                View Source Code
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <style jsx>{`
        .animate-in {
          animation: modalSlideIn 0.3s ease-out;
        }

        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(1rem);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
