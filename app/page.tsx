"use client"

import { useEffect } from "react"
import Preloader, { useSiteReady } from "@/components/preloader"
import Navbar from "@/components/navbar"
import HeroNew from "@/components/hero-new"
import Intro from "@/components/intro"
import CollectionShowcase from "@/components/collection-showcase"
import ProjectsSection from "@/components/projects-section"
import Testimonials from "@/components/testimonals"
import CTA from "@/components/cta"
import Footer from "@/components/footer"
import { scrollToId } from "@/components/site/smooth-scroll"

export default function Home() {
  const ready = useSiteReady()

  useEffect(() => {
    // Prevent browser from auto-scrolling down to previous session position
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual"
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    const id = window.location.hash.slice(1)
    if (id) requestAnimationFrame(() => scrollToId(id, true))
  }, [ready])

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      <Preloader />
      <Navbar />

      <HeroNew />
      <Intro />

      <section aria-label="Granite and Marble Projects">
        <ProjectsSection />
      </section>

      <CollectionShowcase />

      <section aria-label="Client Reviews and Testimonials">
        <Testimonials />
      </section>

      <CTA />
      <Footer />
    </main>
  )
}
