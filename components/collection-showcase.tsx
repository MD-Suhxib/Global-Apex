"use client"

import { useLayoutEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { MediaReveal } from "@/components/site/reveal"
import SectionHeading from "@/components/site/section-heading"
import { getLenis } from "@/components/site/smooth-scroll"

interface SlideItem {
  id: number
  collection: string
  code: string
  subtitle: string
  mainImage: string
  mainImageAlt: string
  tag: string
  lead: string
  description: string
  metrics: { label: string; value: string }[]
}

const SLIDES: SlideItem[] = [
  {
    id: 1,
    collection: "Granite Mining",
    code: "MINING-01",
    subtitle: "Sourcing from Own Mines",
    mainImage: "/panoramic-granite-quarry.jpg",
    mainImageAlt: "Panoramic Granite Quarry with Derrick Crane and Stepped Granite Blocks",
    tag: "DIRECT QUARRY EXTRACTION // 20+ YEARS",
    lead: "Vertical Quarry Ownership & Industrial Extraction",
    description:
      "Directly owning and operating our granite quarries for over two decades. We extract premier raw granite blocks using heavy derrick cranes and diamond wire saws, ensuring zero intermediaries, superior geological density, and massive supply reliability for monumental global projects.",
    metrics: [
      { label: "Quarry Ownership", value: "20+ Yrs" },
      { label: "Mines Operated", value: "100% Direct" },
      { label: "Structural Purity", value: "Grade A+" },
    ],
  },
  {
    id: 2,
    collection: "Stone Processing",
    code: "PROCESSING-02",
    subtitle: "Precision Cutting & Calibration",
    mainImage: "/stone-processing.jpg",
    mainImageAlt: "Heavy Diamond Circular Saw Blade Cutting Stone Slab with Water Jet",
    tag: "FACTORY FABRICATION // HIGH PRECISION",
    lead: "High-Tolerance Multi-Blade Cutting & Slab Calibration",
    description:
      "Our state-of-the-art processing facility transforms raw quarry blocks into calibrated slabs with millimeter precision. Equipped with heavy diamond circular saws, multi-wire gangsaw machinery, automated resin lines, and computerized bridge saws for flawless architectural sizing.",
    metrics: [
      { label: "Slab Tolerance", value: "±0.5 mm" },
      { label: "Machinery", value: "Multi-Blade" },
      { label: "Resin Fortified", value: "Italian Epoxy" },
    ],
  },
  {
    id: 3,
    collection: "Material Texture",
    code: "TEXTURE-03",
    subtitle: "Exotic Formations & Natural Veining",
    mainImage: "/material-texture.webp",
    mainImageAlt: "Steel Grey Flamed Finish Granite Flooring Texture",
    tag: "EXOTIC GEOLOGY // BESPOKE SURFACES",
    lead: "Dramatic Crystalline Formations & Tactile Surfaces",
    description:
      "Every stone slab is a unique natural masterpiece. We curate exquisite swirling veins, deep crystalline structures, and rich mineral tones—finished across distinctive styles including diamond mirror polish, tactile silk leathered, antique honed, and thermal flamed textures.",
    metrics: [
      { label: "Surface Finishes", value: "6 Styles" },
      { label: "Natural Stone", value: "100% Virgin" },
      { label: "Gloss Level", value: "95+ GU" },
    ],
  },
  {
    id: 4,
    collection: "Architectural Fit outs",
    code: "FITOUTS-04",
    subtitle: "Custom Residential & Commercial Spaces",
    mainImage: "/architectural-fitouts.jpg",
    mainImageAlt: "Modern Architectural Luxury Kitchen with Marble Waterfall Island",
    tag: "BESPOKE ARCHITECTURE // PENTHOUSES & HOTELS",
    lead: "Monolithic Kitchen Islands & Master Stone Architecture",
    description:
      "Transforming monolithic stone into breathtaking architectural centerpieces: seamless waterfall kitchen islands, continuous bookmatched feature walls, cantilevered stone staircases, and custom vanity suites engineered with invisible 45° precision miter joints.",
    metrics: [
      { label: "Edge Profiles", value: "45° Miter" },
      { label: "Bookmatching", value: "Continuous" },
      { label: "Turnkey Fitout", value: "Custom" },
    ],
  },
  {
    id: 5,
    collection: "Worldwide Export",
    code: "EXPORT-05",
    subtitle: "Global Sea Port Logistics & Delivery",
    mainImage: "/worldwide-export.jpg",
    mainImageAlt: "Shipping Container Yard with Port Reach Stacker Crane for Global Export",
    tag: "INTERNATIONAL LOGISTICS // DIRECT PORT DISPATCH",
    lead: "Direct Ocean Freight from Indian Ports to the World",
    description:
      "With a fully managed international supply chain, Global Apex exports raw blocks, calibrated slabs, and custom-cut architectural stone directly from major Indian deepwater seaports. All cargo is packed in fumigated ISPM-15 wooden crates with heavy steel bracing.",
    metrics: [
      { label: "Export Reach", value: "Worldwide" },
      { label: "Packing Standard", value: "ISPM-15" },
      { label: "Direct Freight", value: "Ocean Port" },
    ],
  },
]

function Details({ slide }: { slide: SlideItem }) {
  return (
    <div>
      <p className="text-[12px] font-medium tracking-[0.14em] text-orchid">{slide.tag}</p>
      <h3 className="ts-h6 mt-3 text-ink">{slide.lead}</h3>
      <p className="ts-body mt-3">{slide.description}</p>
      <dl className="mt-6 grid grid-cols-3 border-t border-line">
        {slide.metrics.map((m) => (
          <div key={m.label} className="pr-3 pt-4">
            <dd className="ts-h6 text-ink">{m.value}</dd>
            <dt className="mt-1 text-[13px] leading-snug text-ink/55">{m.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default function CollectionShowcase() {
  const [active, setActive] = useState(0)
  const slide = SLIDES[active >= 0 ? active : 0]
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([])
  const pendingAnchor = useRef<{ index: number; top: number } | null>(null)

  useLayoutEffect(() => {
    const anchor = pendingAnchor.current
    if (!anchor) return
    pendingAnchor.current = null
    const btn = btnRefs.current[anchor.index]
    if (!btn) return

    const newTop = btn.getBoundingClientRect().top
    const delta = newTop - anchor.top
    if (Math.abs(delta) > 1) {
      const targetY = Math.max(0, window.scrollY + delta)
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(targetY, { immediate: true })
      else window.scrollTo(0, targetY)
    }
  }, [active])

  const handleDesktopSelect = (i: number) => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      setActive(i)
    }
  }

  const handleClick = (i: number) => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      const btn = btnRefs.current[i]
      const next = active === i ? -1 : i
      if (next !== -1 && btn) {
        pendingAnchor.current = { index: i, top: btn.getBoundingClientRect().top }
      }
      setActive(next)
    } else {
      setActive(i)
    }
  }

  return (
    <section
      id="about"
      aria-label="About Global Apex - Granite Mining and Stone Excellence"
      className="scroll-mt-20 pb-16 md:pb-24"
    >
      <SectionHeading
        eyebrow="NATURAL STONE EXCELLENCE // GLOBAL APEX"
        title="About us"
        subtitle="From our own quarries to finished architecture, shipped worldwide."
        className="mb-12 pt-20 md:mb-16 md:pt-28"
      />
      <div className="grid grid-cols-1 gap-y-10 px-6 md:grid-cols-24 md:gap-x-6 md:px-8">
        <div className="md:col-span-10 lg:col-span-9">
          <div className="md:sticky md:top-28">
            <div className="hidden md:block">
              <MediaReveal className="mt-8 aspect-[4/3] w-full overflow-hidden rounded-md bg-sand">
                {SLIDES.map((s, i) => (
                  <img
                    key={s.id}
                    src={s.mainImage}
                    alt={s.mainImageAlt}
                    className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-ts"
                    style={{ opacity: i === active ? 1 : 0, transform: i === active ? "scale(1)" : "scale(1.06)" }}
                  />
                ))}
              </MediaReveal>

              <div className="mt-6 min-h-[300px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: [0.4, 0.5, 0.1, 1] }}
                  >
                    <Details slide={slide} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-start-12 md:col-end-25">
          <ul className="border-b border-line">
            {SLIDES.map((s, i) => {
              const isActive = i === active
              return (
                <li key={s.id} className="border-t border-line">
                  <button
                    ref={(el) => {
                      btnRefs.current[i] = el
                    }}
                    type="button"
                    onMouseEnter={() => handleDesktopSelect(i)}
                    onFocus={() => handleDesktopSelect(i)}
                    onClick={() => handleClick(i)}
                    aria-expanded={isActive}
                    className={`group flex w-full items-center py-6 text-left md:py-7 ${isActive ? "is-active" : ""}`}
                  >
                    <span className="ts-h6 w-14 shrink-0 tabular-nums text-ink md:w-24">0{i + 1}</span>
                    <span className="flex-1">
                      <span className="ts-roll ts-h3 block text-ink">
                        <span>{s.collection}</span>
                        <span aria-hidden="true">{s.collection}</span>
                      </span>
                      <span className="ts-body mt-1 block text-[15px]">{s.subtitle}</span>
                    </span>
                    <span className="ts-dot relative ml-4 h-10 w-10 shrink-0 text-paper">
                      <ArrowRight
                        size={18}
                        strokeWidth={1.75}
                        className="absolute left-1/2 top-1/2 z-10 transition-all duration-[650ms] ease-ts"
                        style={{ opacity: isActive ? 1 : 0, transform: `translate(${isActive ? "-50%" : "-150%"}, -50%) rotate(-45deg)` }}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="details"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0, transition: { duration: 0 } }}
                        transition={{ duration: 0.55, ease: [0.4, 0.5, 0.1, 1] }}
                        className="overflow-hidden md:hidden"
                      >
                        <div className="pb-8">
                          <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-md bg-sand">
                            <img src={s.mainImage} alt={s.mainImageAlt} className="h-full w-full object-cover" />
                          </div>
                          <Details slide={s} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
