"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import useEmblaCarousel from "embla-carousel-react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { MediaReveal, WordReveal } from "@/components/site/reveal"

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

  const sync = useCallback(() => {
    if (!emblaApi) return
    setCanPrev(emblaApi.canScrollPrev())
    setCanNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    sync()
    emblaApi.on("select", sync).on("reInit", sync)
    return () => {
      emblaApi.off("select", sync).off("reInit", sync)
    }
  }, [emblaApi, sync])

  return (
    <div id="projects" className="scroll-mt-20 pb-24 md:pb-36">
      <div className="grid grid-cols-1 items-end gap-y-4 px-6 md:grid-cols-24 md:gap-x-6 md:px-8">
        <WordReveal as="h2" text="Products" className="ts-h3 text-ink md:col-span-8" />
        <WordReveal
          text={"Granite, marble and stone decors\nfor your luxury projects."}
          className="ts-strong md:col-start-12 md:col-end-21"
          delay={100}
        />
        <div className="hidden justify-end gap-3 md:col-start-21 md:col-end-25 md:flex">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canPrev}
            aria-label="Previous products"
            className="p-1 text-ink transition-opacity disabled:opacity-30"
          >
            <ArrowLeft size={22} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canNext}
            aria-label="Next products"
            className="p-1 text-ink transition-opacity disabled:opacity-30"
          >
            <ArrowRight size={22} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div ref={emblaRef} className="mt-10 cursor-grab overflow-hidden px-6 active:cursor-grabbing md:mt-14 md:px-8">
        <div className="-ml-4 flex md:-ml-6">
          {projects.map((project, i) => (
            <div key={project.id} className="min-w-0 shrink-0 grow-0 basis-[82%] pl-4 sm:basis-1/2 md:pl-6 lg:basis-1/3">
              <Link href={project.link} data-cursor="View" className="ts-hover block" draggable={false}>
                <MediaReveal
                  src={project.image}
                  alt={project.title}
                  className="aspect-[7/8] w-full bg-sand"
                  delay={i * 120}
                />
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="ts-h6 ts-underline text-ink">{project.title}</h3>
                  <span className="text-[13px] font-medium tracking-[0.12em] text-ink/50">{project.category}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
