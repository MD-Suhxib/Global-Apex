"use client"

import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { MediaReveal, WordReveal } from "@/components/site/reveal"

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
  const [current, setCurrent] = useState(0)
  const count = TESTIMONIALS.length

  useEffect(() => {
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % count), 7000)
    return () => clearTimeout(timer)
  }, [current, count])

  const go = (i: number) => setCurrent((i + count) % count)

  return (
    <div id="testimonials" className="bg-sand px-6 py-24 md:px-8 md:py-32">
      <div className="grid grid-cols-1 gap-y-12 md:grid-cols-24 md:gap-x-6">
        <div className="flex flex-col justify-between gap-12 md:col-span-13 lg:col-span-11">
          <div>
            <WordReveal text="What our clients say." className="ts-strong" />
            <WordReveal
              text="Short notes from architects, developers, and hospitality leaders who build with our stone every day."
              className="ts-body mt-1 max-w-[44ch]"
              delay={80}
            />
          </div>

          <div>
            <div className="grid">
              {TESTIMONIALS.map((t, i) => (
                <figure
                  key={t.id}
                  aria-hidden={i !== current}
                  className="col-start-1 row-start-1 transition-opacity duration-500"
                  style={{ opacity: i === current ? 1 : 0, pointerEvents: i === current ? "auto" : "none" }}
                >
                  <WordReveal as="blockquote" text={`“${t.text}”`} active={i === current} className="ts-h4 text-ink" />
                  <figcaption className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-paper text-[14px] font-medium text-ink">
                      {t.initials}
                    </span>
                    <span>
                      <span className="ts-strong block">{t.name}</span>
                      <span className="ts-body block text-[15px]">
                        {t.role}, {t.company}
                      </span>
                    </span>
                    {t.project && (
                      <span className="ml-auto text-[12px] font-medium tracking-[0.14em] text-ink/55">
                        {t.project}
                        {t.verified && <span className="ml-3 text-orchid">{"★".repeat(t.rating)} VERIFIED</span>}
                      </span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex items-center gap-1">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    className="flex h-6 w-6 items-center justify-center"
                  >
                    <span
                      className="block h-2 w-2 rounded-full bg-ink transition-opacity duration-300"
                      style={{ opacity: i === current ? 1 : 0.25 }}
                    />
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => go(current - 1)} aria-label="Previous testimonial" className="p-1 text-ink">
                  <ArrowLeft size={20} strokeWidth={1.5} />
                </button>
                <button type="button" onClick={() => go(current + 1)} aria-label="Next testimonial" className="p-1 text-ink">
                  <ArrowRight size={20} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-start-15 md:col-end-25">
          <MediaReveal
            src="/elegant-marble-hotel-lobby-grand-design.jpg"
            alt="Marble hotel lobby built with Global Apex stone"
            className="aspect-[4/5] w-full rounded-md"
          />
        </div>
      </div>
    </div>
  )
}
