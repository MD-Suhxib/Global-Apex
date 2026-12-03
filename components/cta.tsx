"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { WordReveal } from "@/components/site/reveal"
import RollButton from "@/components/site/roll-button"
import { CONSULTATION_MESSAGE, QUOTE_MESSAGE, openWhatsApp } from "@/lib/site"

export default function CTA() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"])

  return (
    <section
      id="contact"
      ref={ref}
      aria-label="Contact Global Apex"
      className="relative flex min-h-[100svh] scroll-mt-0 items-center overflow-hidden bg-ink text-paper"
    >
      <motion.div style={{ y }} className="absolute -inset-y-[14%] inset-x-0">
        <img src="/Contemporary Marble Kitchen with Garden Views.png" alt="" className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-ink/50" />
      </motion.div>

      <div className="relative z-10 grid w-full grid-cols-1 gap-y-10 px-6 py-28 md:grid-cols-24 md:gap-x-6 md:px-8">
        <div className="md:col-span-7 md:row-start-1">
          <WordReveal text={"Guaranteed response\nwithin 24 hours."} className="ts-strong text-paper" />
        </div>

        <div className="md:col-start-12 md:col-end-25 md:row-start-1">
          <WordReveal as="h2" text="Ready for your next project?" className="ts-h3 text-paper" />
          <WordReveal
            text="Let us help you select the perfect stone for your luxury project. Contact our team today for personalized consultation and competitive quotes."
            className="mt-5 max-w-[46ch] text-[19px] leading-relaxed text-paper/95 md:text-[23px]"
            delay={150}
          />
          <div className="mt-10 flex flex-wrap gap-3">
            <RollButton onClick={() => openWhatsApp(QUOTE_MESSAGE)} variant="accent">
              Get Instant Quote
            </RollButton>
            <RollButton onClick={() => openWhatsApp(CONSULTATION_MESSAGE)} variant="light">
              Schedule Consultation
            </RollButton>
          </div>
        </div>
      </div>
    </section>
  )
}
