"use client"

import { MediaReveal, WordReveal } from "@/components/site/reveal"
import RollButton from "@/components/site/roll-button"

const PARAGRAPHS = [
  "Experience the timeless elegance of our premium granite Collection. Each stone is carefully sourced and curated to ensure the highest quality for your luxury projects.",
  "Discover our exclusive marble collection from around the world. From classic Italian marble to rare exotic stones, we bring sophistication to every space.",
  "Our expert team provides tailored stone solutions for architects and designers. Transform your vision into reality with our premium materials and professional guidance.",
]

export default function Intro() {
  return (
    <section aria-label="About Global Apex" className="px-6 pb-24 pt-20 md:px-8 md:pb-36 md:pt-32">
      <div className="grid grid-cols-1 gap-y-12 md:grid-cols-24 md:gap-x-6">
        <div className="md:col-span-7 lg:col-span-6">
          <WordReveal
            text="Premium Granite and Marble for luxury construction and interior design. Import, export & custom stone solutions for architects, builders, and interior designers."
            className="ts-strong max-w-[34ch]"
          />
          <MediaReveal
            src="/slab display.jpg"
            alt="Granite slabs on display at Global Apex"
            className="mt-8 aspect-square w-full max-w-[420px]"
            delay={150}
          />
          <div className="mt-6">
            <RollButton href="/work" variant="simple">
              Learn more
            </RollButton>
          </div>
        </div>

        <div className="flex flex-col gap-8 md:col-start-12 md:col-end-25 md:gap-10">
          {PARAGRAPHS.map((text, i) => (
            <WordReveal key={i} text={text} className="ts-lead" delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  )
}
