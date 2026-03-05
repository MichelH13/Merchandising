import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Problem } from "@/components/problem"
import { Services } from "@/components/services"
import { Benefits } from "@/components/benefits"
import { Stats } from "@/components/stats"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Problem />
      <Services />
      <Benefits />
      <Stats />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
