import { Navigation } from "@/components/navigation"
import { ScrollProgress } from "@/components/scroll-progress"
import { ServicesHero } from "@/components/services-hero"
import { ServiceCards } from "@/components/service-cards"
import { ProcessSection } from "@/components/process-section"
import { Footer } from "@/components/footer"

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <ScrollProgress />
      <Navigation />
      <ServicesHero />
      <ServiceCards />
      <ProcessSection />
      <Footer />
    </main>
  )
}
