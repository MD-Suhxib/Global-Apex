"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Letters } from "@/components/site/reveal"
import { lockScroll, unlockScroll } from "@/components/site/smooth-scroll"

// In-memory + window session tracking: resets on page refresh/reload, persists across client-side navigation and back/forward
export let hasLoadedInitial = false

export function markInitialLoaded() {
  hasLoadedInitial = true
  if (typeof window !== "undefined") {
    ;(window as unknown as Record<string, boolean>).__gaPreloaderDone = true
  }
}

function isInitialDone() {
  if (hasLoadedInitial) return true
  if (typeof window !== "undefined") {
    if ((window as unknown as Record<string, boolean>).__gaPreloaderDone) return true
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined
    if (nav?.type === "back_forward") return true
  }
  return false
}

/** True once the preloader has finished (immediately on client-side navigations and back/forward). */
export function useSiteReady() {
  const [ready, setReady] = useState(() => isInitialDone())

  useEffect(() => {
    if (isInitialDone()) {
      markInitialLoaded()
      setReady(true)
      return
    }
    const done = () => setReady(true)
    window.addEventListener("preloader-finished", done)
    const fallback = setTimeout(done, 4500)
    return () => {
      window.removeEventListener("preloader-finished", done)
      clearTimeout(fallback)
    }
  }, [])

  return ready
}

export default function Preloader() {
  const [loading, setLoading] = useState(() => !isInitialDone())
  const [progress, setProgress] = useState(() => (isInitialDone() ? 100 : 0))

  useEffect(() => {
    if (isInitialDone()) {
      markInitialLoaded()
      setLoading(false)
      window.dispatchEvent(new CustomEvent("preloader-finished"))
      return
    }

    lockScroll()

    let interval: ReturnType<typeof setInterval> | undefined
    const startDelay = setTimeout(() => {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            if (interval) clearInterval(interval)
            return 100
          }
          const step = prev < 30 ? Math.floor(Math.random() * 2) + 2 : prev < 80 ? Math.floor(Math.random() * 2) + 1 : 1
          return Math.min(prev + step, 100)
        })
      }, 28)
    }, 300)

    return () => {
      clearTimeout(startDelay)
      if (interval) clearInterval(interval)
      unlockScroll()
    }
  }, [])

  useEffect(() => {
    if (progress === 100 && !isInitialDone()) {
      const timer = setTimeout(() => {
        markInitialLoaded()
        setLoading(false)
        unlockScroll()
        window.scrollTo(0, 0)
        window.dispatchEvent(new CustomEvent("preloader-finished"))
      }, 350)
      return () => clearTimeout(timer)
    }
  }, [progress])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="global-apex-preloader"
          data-preloader
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 1.1, ease: [0.77, 0, 0.175, 1] } }}
          className="fixed inset-0 z-[99999] flex select-none flex-col justify-between bg-paper px-6 py-6 text-ink md:px-8"
        >
          <div className="flex items-start justify-between">
            <span className="ts-strong">Natural Stone &bull; Worldwide</span>
            <span className="ts-body hidden sm:block">Premium Granite &amp; Marble</span>
          </div>

          <div className="w-full text-center">
            <div className="font-display whitespace-nowrap text-[7.2vw] leading-none tracking-[0.04em] sm:text-[7.8vw] md:text-[7vw]">
              <Letters text="GLOBAL APEX" active delay={150} />
            </div>
            <div className="font-display mt-3 whitespace-nowrap text-[2.8vw] uppercase tracking-[0.28em] text-ink/65 sm:text-[2.1vw] md:mt-4 md:text-[1.15vw] md:tracking-[0.32em]">
              <Letters text="Stone World" active delay={320} />
            </div>
          </div>

          <div className="flex items-end justify-between gap-6">
            <div className="h-px flex-1 bg-line">
              <div className="h-px bg-orchid transition-[width] duration-100 ease-out" style={{ width: `${progress}%` }} />
            </div>
            <span className="ts-h3 w-[3.5ch] text-right tabular-nums">{progress}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
