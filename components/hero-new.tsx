"use client"

import { useRef, type CSSProperties } from "react"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import { FitText, Letters, WordReveal } from "@/components/site/reveal"
import RollButton from "@/components/site/roll-button"
import { useSiteReady } from "@/components/preloader"

const HERO = {
  title: "Custom Stone Solutions",
  image: "/Modern Kitchen with Orchid and Pendant Lights.png",
  imageAlt: "Modern kitchen with a white granite countertop island, orchid and crystal pendant lights",
  ratio: 1672 / 941,
  // Point on the countertop, as a percentage of the uncropped image
  countertop: { x: 33, y: 74 },
}

const MINES = {
  tag: "DIRECT QUARRY EXTRACTION // 20+ YEARS",
  title: "Own Mines Production",
  lead: "Directly owning and operating our granite quarries for over two decades.",
  image: "/panoramic-granite-quarry.jpg",
}

const EASE = [0.4, 0.5, 0.1, 1] as const

function CountertopCallout({ show }: { show: boolean }) {
  const base = 1.4

  return (
    <div className="absolute h-0 w-0" style={{ left: `${HERO.countertop.x}%`, top: `${HERO.countertop.y}%` }}>
      <motion.span
        className="absolute -left-[7px] -top-[7px] h-[14px] w-[14px] rounded-full border-2 border-paper bg-orchid shadow-[0_0_0_4px_rgba(166,95,43,0.25)]"
        initial={{ scale: 0 }}
        animate={show ? { scale: 1 } : { scale: 0 }}
        transition={{ duration: 0.6, delay: base + 1.1, ease: EASE }}
      />
      {show && (
        <motion.span
          className="absolute -left-[7px] -top-[7px] h-[14px] w-[14px] rounded-full border border-orchid"
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: [1, 3], opacity: [0.9, 0] }}
          transition={{ duration: 1.8, delay: base + 1.5, repeat: Infinity, ease: "easeOut" }}
        />
      )}

      <svg
        className="absolute left-[6px] -top-[126px] h-[120px] w-[116px] -scale-x-100 overflow-visible sm:-top-[136px] sm:h-[130px] sm:w-[144px] md:left-[8px] md:-top-[176px] md:h-[170px] md:w-[192px]"
        viewBox="0 0 160 140"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M18 10 C 14 70, 60 128, 146 132"
          stroke="var(--orchid)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: show ? 1 : 0 }}
          transition={{ duration: 1.1, delay: base, ease: [0.65, 0, 0.35, 1] }}
        />
        <motion.path
          d="M134 123 L147 132 L134 141"
          stroke="var(--orchid)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={show ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.35, delay: base + 1.0, ease: EASE }}
        />
      </svg>

      <motion.div
        className="absolute left-[104px] -top-[130px] sm:left-[134px] sm:-top-[140px] md:left-[183px] md:-top-[180px]"
        initial={{ opacity: 0, y: 12 }}
        animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.8, delay: base - 0.2, ease: EASE }}
      >
        <div className="-translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full bg-paper py-2 pl-3 pr-4 text-ink shadow-[0_8px_30px_rgba(13,12,9,0.18)]">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-orchid" />
            <WordReveal as="span" text="Granite Countertop." active={show} delay={(base - 0.05) * 1000} className="text-[15px] font-medium md:text-[17px]" />
          </span>
        </div>
      </motion.div>
    </div>
  )
}

function MinesPanel() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1])

  return (
    <div ref={ref} className="relative h-[165svh] [clip-path:inset(0)]">
      <div className="fixed inset-0">
        <motion.img
          src={MINES.image}
          alt="Panoramic granite quarry"
          style={{ scale }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-paper">
          <WordReveal text={MINES.tag} active={inView} className="mb-5 text-[12px] font-semibold tracking-[0.28em] md:text-[13px]" />
          <WordReveal
            as="h2"
            text={MINES.title}
            active={inView}
            delay={80}
            className="font-display text-[clamp(34px,7.2vw,124px)] font-bold uppercase leading-[0.95] tracking-[0.01em]"
          />
          <WordReveal text={MINES.lead} active={inView} delay={200} className="mt-6 max-w-[36ch] text-[16px] leading-relaxed md:text-[20px]" />
        </div>
      </div>
    </div>
  )
}

export default function HeroNew() {
  const ready = useSiteReady()

  return (
    <section id="home" aria-label="Global Apex premium granite and marble" className="relative bg-ink text-paper">
      <div className="relative h-[100svh] [clip-path:inset(0)]">
        <div className="fixed inset-0 [container-type:size]">
        <div
          className="absolute top-1/2 -translate-y-1/2 [--focus:0.35] md:[--focus:0.5]"
          style={{
            ["--w" as string]: `max(100cqw, calc(100cqh * ${HERO.ratio}))`,
            width: "var(--w)",
            height: `max(100cqh, calc(100cqw / ${HERO.ratio}))`,
            left: "clamp(calc(100cqw - var(--w)), calc(50cqw - var(--w) * var(--focus)), 0px)",
          } as CSSProperties}
        >
          <div
            className="absolute inset-0"
            style={{
              transform: ready ? "scale(1)" : "scale(1.08)",
              transition: "transform 2.4s cubic-bezier(0.4, 0.5, 0.1, 1)",
            }}
          >
            <img src={HERO.image} alt={HERO.imageAlt} className="h-full w-full object-cover" fetchPriority="high" />
            <div className="absolute inset-x-0 top-0 h-[45%] bg-gradient-to-b from-ink/75 via-ink/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-ink/45 to-transparent" />
            <CountertopCallout show={ready} />
          </div>
        </div>
        </div>

        <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between px-6 pb-10 pt-5 sm:pb-14 md:px-8 md:pt-6">
        <div className="max-w-[13ch] sm:max-w-[18ch] md:max-w-[min(36vw,640px)]">
          <WordReveal
            as="h1"
            text={HERO.title}
            active={ready}
            delay={500}
            className="text-[clamp(28px,7vw,42px)] leading-[1.08] font-normal tracking-[-0.01em] text-paper drop-shadow-[0_2px_12px_rgba(13,12,9,0.4)] md:text-[clamp(26px,2.5vw,44px)] md:leading-[1.12] md:drop-shadow-none"
          />
        </div>

        <div>
          <div className="pointer-events-auto mb-5 flex justify-end md:mb-6">
            <RollButton href="/#projects" variant="light">
              View Products
            </RollButton>
          </div>

          <FitText className="pr-12 font-display text-paper md:pr-16">
            <Letters text="GLOBAL APEX" active={ready} delay={200} />
          </FitText>
        </div>
        </div>
      </div>
      <MinesPanel />
    </section>
  )
}
