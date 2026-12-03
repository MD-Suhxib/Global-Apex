"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight, X } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { MediaReveal, WordReveal } from "@/components/site/reveal"
import { useHashNavigation } from "@/components/site/roll-button"
import { lockScroll, unlockScroll } from "@/components/site/smooth-scroll"

export interface GalleryImage {
  id: number
  name: string
  type: string
  image: string
}

type GalleryViewProps = {
  title: string
  subtitle: string
  images: GalleryImage[]
}

export default function GalleryView({ title, subtitle, images }: GalleryViewProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const current = selected === null ? null : images[selected]
  const onHashClick = useHashNavigation()

  const step = useCallback(
    (dir: number) => setSelected((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  )

  useEffect(() => {
    if (selected === null) return
    lockScroll()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null)
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      unlockScroll()
    }
  }, [selected, step])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="px-6 pb-20 pt-24 md:px-8 md:pb-28 md:pt-28">
        <div className="grid grid-cols-1 items-end gap-y-5 md:grid-cols-24 md:gap-x-6">
          <div className="md:col-span-11">
            <Link
              href="/#projects"
              onClick={(e) => onHashClick(e, "/#projects")}
              className="group mb-6 inline-flex items-center gap-3 rounded-full border border-line bg-sand/70 py-1.5 pl-2 pr-5 text-[15px] font-medium text-ink transition-colors duration-300 hover:border-orchid hover:bg-orchid hover:text-paper"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-paper transition-colors duration-300 group-hover:bg-paper group-hover:text-orchid">
                <ArrowLeft size={14} strokeWidth={2} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
              </span>
              <span>Back to Products</span>
            </Link>
            <WordReveal as="h1" text={title} className="ts-h1 text-ink" />
          </div>
          <div className="md:col-start-12 md:col-end-21">
            <WordReveal text={subtitle} className="ts-strong" delay={120} />
          </div>
          <div className="ts-body md:col-start-21 md:col-end-25 md:text-right">
            {String(images.length).padStart(2, "0")} stones
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
          {images.map((img, index) => (
            <button
              key={img.id}
              type="button"
              data-cursor="View"
              onClick={() => setSelected(index)}
              className="ts-hover block text-left"
            >
              <MediaReveal src={img.image} alt={img.name} className="aspect-[4/3] w-full bg-sand" delay={(index % 3) * 120} />
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h2 className="ts-h6 ts-underline text-ink">{img.name}</h2>
                <span className="text-[13px] font-medium tracking-[0.12em] text-ink/50 uppercase">{img.type}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <Footer />

      <AnimatePresence>
        {current && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[70] flex flex-col bg-ink/95 text-paper"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.name}
          >
            <div className="flex items-center justify-between px-6 py-5 md:px-8 md:py-6" onClick={(e) => e.stopPropagation()}>
              <span className="ts-body tabular-nums text-paper/60">
                {String((selected ?? 0) + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
              </span>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close" className="p-1 text-paper">
                <X size={26} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center px-6 md:px-20">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.name}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.6, ease: [0.4, 0.5, 0.1, 1] }}
                  className="max-h-full max-w-full rounded-md object-contain"
                  onClick={(e) => e.stopPropagation()}
                />
              </AnimatePresence>
            </div>

            <div className="flex items-end justify-between gap-6 px-6 py-6 md:px-8" onClick={(e) => e.stopPropagation()}>
              <div>
                <h3 className="ts-h4">{current.name}</h3>
                <p className="mt-1 text-[13px] font-medium tracking-[0.12em] text-paper/60 uppercase">{current.type}</p>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="p-1">
                  <ArrowLeft size={24} strokeWidth={1.5} />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next image" className="p-1">
                  <ArrowRight size={24} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
