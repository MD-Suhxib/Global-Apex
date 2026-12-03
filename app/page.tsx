"use client"

import { useEffect } from "react"
import Preloader, { useSiteReady } from "@/components/preloader"
import Navbar from "@/components/navbar"
import HeroNew from "@/components/hero-new"
import CollectionShowcase from "@/components/collection-showcase"
import ProjectsSection from "@/components/projects-section"
import Testimonials from "@/components/testimonals"
import CTA from "@/components/cta"
import Footer from "@/components/footer"
import { scrollToId } from "@/components/site/smooth-scroll"

let handledInitialLoad = false

export default function Home() {
  const ready = useSiteReady()

  useEffect(() => {
    // Prevent browser from auto-scrolling down to previous session position
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual"
    }
    if (!handledInitialLoad) {
      handledInitialLoad = true
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
      if (nav?.type === "reload" && window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname)
        window.scrollTo(0, 0)
      }
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    const id = window.location.hash.slice(1)
    if (id) {
      requestAnimationFrame(() => {
        scrollToId(id, true)
        window.history.replaceState(null, "", window.location.pathname)
      })
    }
  }, [ready])

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background">
      <Preloader />
      <Navbar />

      <HeroNew />

      <CollectionShowcase />

      <section aria-label="Granite and Marble Projects">
        <ProjectsSection />
      </section>

      <section aria-label="Client Reviews and Testimonials">
        <Testimonials />
      </section>

      <CTA />
      <Footer />
    </main>
  )
}
