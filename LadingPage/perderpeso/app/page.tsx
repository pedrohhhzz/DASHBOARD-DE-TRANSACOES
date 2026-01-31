import { Hero } from "@/components/sections/Hero"
import { PainPoint } from "@/components/sections/PainPoint"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { FinalCTA } from "@/components/sections/FinalCTA"
import { Footer } from "@/components/sections/Footer"
import { Header } from "@/components/sections/Header"

export default function Page() {
  return (
    <>
      <Header/>
      <Hero />
      <PainPoint />
      <HowItWorks />
      <FinalCTA />
      <Footer />
    </>
  )
}