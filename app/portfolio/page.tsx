import { Navigation } from "@/components/navigation"
import { ScrollProgress } from "@/components/scroll-progress"
import { PortfolioHero } from "@/components/portfolio-hero"
import { ProjectGrid } from "@/components/project-grid"
import { Footer } from "@/components/footer"

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-background">
      <ScrollProgress />
      <Navigation />
      <PortfolioHero />
      <ProjectGrid />
      <Footer />
    </main>
  )
}
