"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Eye } from "lucide-react"
import { ProjectModal } from "@/components/project-modal"

const categories = ["All", "Web Apps", "Mobile Apps", "AI Integration", "E-commerce"]

const projects = [
  {
    id: 1,
    title: "AI-Powered E-commerce Platform",
    description: "Next-generation shopping experience with personalized AI recommendations and voice search.",
    category: "E-commerce",
    image: "/project-ecommerce.png",
    technologies: ["React", "Next.js", "AI/ML", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Smart Healthcare Mobile App",
    description: "Revolutionary healthcare app with AI diagnosis assistance and telemedicine integration.",
    category: "Mobile Apps",
    image: "/project-healthcare.png",
    technologies: ["React Native", "TensorFlow", "Firebase"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Financial Analytics Dashboard",
    description: "Real-time financial data visualization with predictive analytics and automated reporting.",
    category: "Web Apps",
    image: "/project-finance.png",
    technologies: ["Vue.js", "D3.js", "Python", "AWS"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 4,
    title: "AI Content Generator",
    description: "Advanced content creation platform powered by GPT models and natural language processing.",
    category: "AI Integration",
    image: "/project-content.png",
    technologies: ["React", "OpenAI", "Node.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 5,
    title: "Smart Home IoT App",
    description: "Comprehensive IoT management system with AI-driven automation and energy optimization.",
    category: "Mobile Apps",
    image: "/project-iot.png",
    technologies: ["Flutter", "IoT", "Machine Learning"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Real Estate Platform",
    description: "Modern property marketplace with virtual tours and AI-powered property valuation.",
    category: "Web Apps",
    image: "/project-realestate.png",
    technologies: ["Next.js", "Three.js", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
]

export function ProjectGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)
  const [filteredProjects, setFilteredProjects] = useState(projects)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const filtered =
      selectedCategory === "All" ? projects : projects.filter((project) => project.category === selectedCategory)
    setFilteredProjects(filtered)
  }, [selectedCategory])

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

    const cards = sectionRef.current?.querySelectorAll(".project-card")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [filteredProjects])

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={`font-exo2 transition-all duration-300 ${
                selectedCategory === category
                  ? "neon-glow"
                  : "border-primary/50 hover:border-primary hover:bg-primary/10 bg-transparent"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className={`project-card group bg-card/50 border-border/50 hover:border-primary/50 transition-all duration-500 hover:neon-glow hover:-translate-y-2 cursor-pointer translate-y-8 ${
                project.featured ? "lg:col-span-2" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={project.image || "/placeholder.svg?height=300&width=400"}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-2">
                    <Button size="sm" variant="secondary" className="neon-glow">
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button size="sm" variant="outline" className="border-primary/50 bg-transparent">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Live
                    </Button>
                    <Button size="sm" variant="outline" className="border-primary/50 bg-transparent">
                      <Github className="w-4 h-4 mr-1" />
                      Code
                    </Button>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                    {project.category}
                  </Badge>
                  {project.featured && (
                    <Badge variant="outline" className="border-accent/50 text-accent">
                      Featured
                    </Badge>
                  )}
                </div>
                <h3 className="font-orbitron text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="font-exo2 text-muted-foreground text-sm mb-4 text-pretty">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 text-xs bg-muted/50 text-muted-foreground rounded font-exo2">
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} isOpen={!!selectedProject} onClose={() => setSelectedProject(null)} />
      )}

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
