import { Navigation } from "@/components/navigation"
import { ScrollProgress } from "@/components/scroll-progress"
import { AboutHero } from "@/components/about-hero"
import { CompanyStory } from "@/components/company-story"
import { Timeline } from "@/components/timeline"
import { TeamSection } from "@/components/team-section"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <ScrollProgress />
      <Navigation />
      <AboutHero />
      <CompanyStory />
      <Timeline />
      <TeamSection />
      <Footer />
    </main>
  )
}
