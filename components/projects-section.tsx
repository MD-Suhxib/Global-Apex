"use client"

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react"
import Link from "next/link"
import useEmblaCarousel from "embla-carousel-react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { MediaReveal } from "@/components/site/reveal"
import SectionHeading from "@/components/site/section-heading"

const projects = [
  {
    id: 1,
    title: "Finished Granite Material",
    category: "COMMERCIAL",
    image: "/premium-stone-retail-showroom-display.jpg",
    link: "/gallery",
  },
  {
    id: 2,
    title: "Granite Rough Blocks",
    category: "COMMERCIAL",
    image: "/raw blocks.jpg",
    link: "/gallery02",
  },
  {
    id: 3,
    title: "Luxury Stone Decors",
    category: "RESIDENTIAL",
    image: "/luxury-marble-granite-penthouse-interior.jpg",
    link: "/gallery04",
  },
  {
    id: 4,
    title: "Grand Marble Slabs",
    category: "COMMERCIAL",
    image: "/marble2.jpg",
    link: "/gallery03",
  },
]

export default function ProjectsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", dragFree: false })
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [selected, setSelected] = useState(0)
  const [snapCount, setSnapCount] = useState(projects.length)
  const lastEdgeSwipeRef = useRef(0)

  const sync = useCallback(() => {
    if (!emblaApi) return
    setCanPrev(emblaApi.canScrollPrev())
    setCanNext(emblaApi.canScrollNext())
    setSelected(emblaApi.selectedScrollSnap())
    setSnapCount(emblaApi.scrollSnapList().length)
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    sync()
    emblaApi.on("select", sync).on("reInit", sync)
    return () => {
      emblaApi.off("select", sync).off("reInit", sync)
    }
  }, [emblaApi, sync])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!emblaApi) return
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return
    const now = Date.now()
    if (now - lastEdgeSwipeRef.current < 450) return

    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width

    if (ratio > 0.75 && emblaApi.canScrollNext()) {
      lastEdgeSwipeRef.current = now
      emblaApi.scrollNext()
    } else if (ratio < 0.25 && emblaApi.canScrollPrev()) {
      lastEdgeSwipeRef.current = now
      emblaApi.scrollPrev()
    }
  }

  return (
    <div id="projects" className="scroll-mt-20 overflow-x-hidden pb-16 pt-16 md:pb-28 md:pt-24">
      <SectionHeading
        eyebrow="PREMIUM GRANITE & MARBLE"
        title="Products"
        subtitle="Granite, marble and stone decors for your luxury projects."
      />
      <div className="mt-8 flex items-center justify-between gap-4 px-5 sm:px-6 md:mt-10 md:justify-end md:px-8">
        <div className="flex items-center gap-1.5 md:hidden">
          {Array.from({ length: snapCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Go to product slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === selected ? "w-6 bg-orchid" : "w-2 bg-ink/20"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canPrev}
            aria-label="Previous products"
            className="p-1.5 text-ink transition-opacity disabled:opacity-30"
          >
            <ArrowLeft size={22} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canNext}
            aria-label="Next products"
            className="p-1.5 text-ink transition-opacity disabled:opacity-30"
          >
            <ArrowRight size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div
        ref={emblaRef}
        onMouseMove={handleMouseMove}
        className="mt-6 cursor-grab touch-pan-y overflow-hidden px-5 active:cursor-grabbing sm:px-6 md:mt-12 md:px-8"
      >
        <div className="-ml-4 flex md:-ml-6">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className="min-w-0 shrink-0 grow-0 basis-[84%] pl-4 sm:basis-1/2 md:pl-6 lg:basis-1/3"
            >
              <Link href={project.link} data-cursor="View" className="ts-hover block" draggable={false}>
                <MediaReveal
                  src={project.image}
                  alt={project.title}
                  className="aspect-[4/5] w-full bg-sand sm:aspect-[7/8]"
                  delay={i * 120}
                />
                <div className="mt-4 flex items-baseline justify-between gap-3 sm:mt-5 sm:gap-4">
                  <h3 className="ts-h6 ts-underline min-w-0 truncate text-ink">{project.title}</h3>
                  <span className="shrink-0 text-[11px] font-medium tracking-[0.12em] text-ink/50 sm:text-[13px]">
                    {project.category}
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
