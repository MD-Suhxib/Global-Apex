"use client"

import { useCallback, useEffect, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react"
import SectionHeading from "@/components/site/section-heading"

interface TestimonialItem {
  id: number
  name: string
  role: string
  company: string
  project?: string
  initials: string
  rating: number
  text: string
  verified: boolean
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Lead Architect",
    company: "Design Studio International",
    project: "CORPORATE OFFICE, MUMBAI",
    initials: "PS",
    rating: 5,
    verified: true,
    text: "The marble selection from Global Apex transformed our commercial space into a masterpiece. Their attention to detail and quality control is remarkable. Highly recommended for architects working on luxury projects.",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    role: "Project Manager",
    company: "Foxconn Pvt Ltd.",
    project: "PREMIUM RESIDENTIAL COMPLEX",
    initials: "RK",
    rating: 5,
    verified: true,
    text: "Global Apex provided exceptional granite for our premium residential project. The quality and finish exceeded our expectations. Their team was professional and delivered on time, making our luxury Company project a huge success.",
  },
  {
    id: 3,
    name: "Sanjay Mehta",
    role: "CEO",
    company: "Elite Developers",
    project: "COMMERCIAL LANDMARKS",
    initials: "SM",
    rating: 5,
    verified: true,
    text: "The exotic granite collection helped us create unique spaces that impressed our most discerning clients. Global Apex's expertise in stone selection is unmatched in the industry.",
  },
  {
    id: 4,
    name: "Amit Patel",
    role: "Procurement Head",
    company: "Heritage Hotels Group",
    project: "5-STAR HOTEL CHAIN",
    initials: "AP",
    rating: 5,
    verified: true,
    text: "We've been sourcing stones from Global Apex for 3 years across multiple hotel projects. Consistent quality, reliable delivery, and excellent customer service. They understand luxury requirements perfectly.",
  },
  {
    id: 5,
    name: "Vikram Singhania",
    role: "Principal Designer",
    company: "Aura Luxury Residences, Dubai",
    project: "ULTRA-LUXURY PENTHOUSES",
    initials: "VS",
    rating: 5,
    verified: true,
    text: "The bookmatched granite slabs and precision-mitered waterfall island supplied by Global Apex are absolute showstoppers. Their ability to deliver export-grade blocks with exact vein continuity made our turnkey penthouse project truly world-class.",
  },
  {
    id: 6,
    name: "Elena Rostova",
    role: "Chief Sourcing Director",
    company: "Continental Façades & Resorts",
    project: "WATERFRONT LUXURY RESORTS",
    initials: "ER",
    rating: 5,
    verified: true,
    text: "Sourcing zero-defect granite blocks directly from their proprietary quarries gave us complete peace of mind. Global Apex handled international ocean freight, ISPM-15 crating, and strict calibration flawlessly.",
  },
]

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" })
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  const onSelect = useCallback(() => {
    if (emblaApi) setCurrent(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on("select", onSelect).on("reInit", onSelect)
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect)
    }
  }, [emblaApi, onSelect])

  useEffect(() => {
    if (!emblaApi || paused) return
    const timer = setInterval(() => emblaApi.scrollNext(), 4000)
    return () => clearInterval(timer)
  }, [emblaApi, paused, current])

  return (
    <div id="testimonials" className="overflow-hidden bg-sand py-24 md:py-32">
      <SectionHeading
        eyebrow="CLIENT REVIEWS"
        title="What our clients say"
        subtitle="Short notes from architects, developers, and hospitality leaders who build with our stone every day."
      />

      <div
        ref={emblaRef}
        className="mt-14 cursor-grab active:cursor-grabbing md:mt-20"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="flex">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.id} className="min-w-0 shrink-0 grow-0 basis-[86%] px-2.5 sm:basis-[55%] md:px-3 lg:basis-[30%] xl:basis-[26%]">
              <article
                className={`flex h-full flex-col rounded-md border border-line bg-paper p-6 shadow-[0_10px_30px_rgba(13,12,9,0.06)] transition-[opacity,transform] duration-500 md:p-7 ${
                  i === current ? "opacity-100" : "opacity-60 lg:opacity-100"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} size={15} className="fill-orchid text-orchid" />
                    ))}
                  </div>
                  <Quote size={30} strokeWidth={1.25} className="-mt-1 rotate-180 fill-orchid/10 text-orchid/40" />
                </div>

                {t.project && (
                  <p className="mt-4 text-[11px] font-semibold tracking-[0.2em] text-ink/45">{t.project}</p>
                )}

                <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/75 md:text-[16px]">
                  &ldquo;{t.text}&rdquo;
                </blockquote>

                <footer className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold uppercase tracking-[0.06em] text-ink">{t.name}</p>
                    <p className="truncate text-[13px] text-ink/55">
                      {t.role}, {t.company}
                    </p>
                  </div>
                  {t.verified && (
                    <span className="shrink-0 rounded-sm bg-orchid/10 px-2 py-1 text-[10px] font-semibold tracking-[0.14em] text-orchid">
                      VERIFIED
                    </span>
                  )}
                </footer>
              </article>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-6 px-6">
        <button type="button" onClick={() => emblaApi?.scrollPrev()} aria-label="Previous testimonial" className="p-1 text-ink">
          <ArrowLeft size={20} strokeWidth={1.5} />
        </button>
        <div className="flex items-center gap-1">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className="flex h-6 items-center justify-center px-1"
            >
              <span
                className="block h-1.5 rounded-full bg-ink transition-all duration-300"
                style={{ width: i === current ? 22 : 6, opacity: i === current ? 1 : 0.25 }}
              />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => emblaApi?.scrollNext()} aria-label="Next testimonial" className="p-1 text-ink">
          <ArrowRight size={20} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}
