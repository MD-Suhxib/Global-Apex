"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import Lenis from "lenis"
import { markInitialLoaded } from "@/components/preloader"

let lenis: Lenis | null = null
let locks = 0

export function getLenis() {
  return lenis
}

export function lockScroll() {
  locks += 1
  lenis?.stop()
  document.documentElement.style.overflow = "hidden"
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1)
  if (locks === 0) {
    lenis?.start()
    document.documentElement.style.overflow = ""
  }
}

export function scrollToId(id: string, immediate = false) {
  const el = document.getElementById(id)
  if (!el) return false
  if (lenis) {
    lenis.scrollTo(el, { offset: 0, immediate, duration: 1.0 })
  } else {
    el.scrollIntoView({ behavior: immediate ? "auto" : "smooth", block: "start" })
  }
  return true
}

export function scrollToTop(immediate = false) {
  if (lenis) lenis.scrollTo(0, { immediate, duration: 1.4 })
  else window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" })
}

export default function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    lenis = new Lenis({ lerp: 0.25, wheelMultiplier: 0.75, smoothWheel: true })
    if (locks > 0) lenis.stop()

    let frame = 0
    const raf = (time: number) => {
      lenis?.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis?.destroy()
      lenis = null
    }
  }, [])

  useEffect(() => {
    if (pathname !== "/") {
      markInitialLoaded()
    }
    if (window.location.hash) return
    scrollToTop(true)
  }, [pathname])

  return null
}
