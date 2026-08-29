import { HeroSection } from "@/components/hero-section"
import { ProfileSection } from "@/components/profile-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { ElectionSection } from "@/components/election-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <ProfileSection />
      <PortfolioSection />
      <ElectionSection />
      <SiteFooter />
    </main>
  )
}
