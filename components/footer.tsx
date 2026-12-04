"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { motion, useInView, useScroll, useTransform } from "framer-motion"
import RollButton, { useHashNavigation } from "@/components/site/roll-button"
import { FitText, Letters } from "@/components/site/reveal"
import { scrollToTop } from "@/components/site/smooth-scroll"
import { BUSINESS_HOURS, EMAILS, GENERAL_MESSAGE, NAV_LINKS, PHONES, SOCIAL_LINKS, openWhatsApp } from "@/lib/site"

export default function Footer() {
  const ref = useRef<HTMLElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const logoIn = useInView(logoRef, { once: true, amount: 0.6 })
  const [isDesktop, setIsDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"])
  const onHashClick = useHashNavigation()

  return (
    <footer ref={ref} className="relative overflow-hidden bg-sand">
      <motion.div style={isDesktop ? { y } : undefined} className="px-6 pb-8 pt-16 md:px-8 md:pt-24">
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-24 md:gap-x-6">
          <div className="md:col-span-11">
            <p className="ts-h4 text-ink">
              Serving Clients Worldwide.
              <br />
              Premium Stone Solutions Since 2007.
            </p>

            <ul className="mt-8 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.name}>
                  <RollButton href={s.href} external={s.href !== "#"} variant="light">
                    {s.name}
                  </RollButton>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <span className="ts-strong">Business Hours</span>
              <p className="ts-body mt-1">{BUSINESS_HOURS}</p>
              <p className="ts-body mt-3 max-w-[44ch] text-[15px]">
                Guaranteed response within 24 hours. Chat with us on WhatsApp for a quick response.
              </p>
            </div>
          </div>

          <nav aria-label="Footer" className="md:col-start-12 md:col-end-18">
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={(e) => onHashClick(e, link.href)}
                    className="group inline-block text-[26px] font-medium leading-tight text-ink md:text-[28px]"
                  >
                    <span className="ts-roll">
                      <span>{link.name}</span>
                      <span aria-hidden="true">{link.name}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-start-19 md:col-end-25">
            <span className="ts-strong">Contact</span>
            <address className="ts-body mt-1 not-italic">
              {EMAILS.map((email) => (
                <a key={email} href={`mailto:${email}`} className="block break-all transition-colors hover:text-ink">
                  {email}
                </a>
              ))}
              <span className="mt-3 block" />
              {PHONES.map((p) => (
                <a key={p.raw} href={`tel:+${p.raw}`} className="block transition-colors hover:text-ink">
                  {p.label}
                </a>
              ))}
            </address>
            <div className="mt-6">
              <RollButton onClick={() => openWhatsApp(GENERAL_MESSAGE)} variant="simple">
                WhatsApp
              </RollButton>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 items-end gap-y-8 md:mt-28 md:grid-cols-24 md:gap-x-6">
          <div ref={logoRef} className="md:col-span-10 lg:col-span-9">
            <div className={`ts-logo-sweep ${logoIn ? "is-in" : ""}`}>
              <FitText className="font-display text-paper">
                <Letters text="GLOBAL APEX" active={logoIn} delay={400} />
              </FitText>
            </div>
          </div>
          <div className="ts-body text-[15px] md:col-start-12 md:col-end-21">
            <p>Natural Stone &bull; Worldwide</p>
            <p>&copy; 2025 Global Apex. All rights reserved.</p>
          </div>
          <div className="md:col-start-21 md:col-end-25 md:text-right">
            <RollButton onClick={() => scrollToTop()} variant="simple">
              Back to top
            </RollButton>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
