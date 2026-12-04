"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import RollButton, { useHashNavigation } from "@/components/site/roll-button"
import { Letters, WordReveal } from "@/components/site/reveal"
import { lockScroll, unlockScroll } from "@/components/site/smooth-scroll"
import { BUSINESS_HOURS, EMAILS, NAV_LINKS, PHONES, SOCIAL_LINKS } from "@/lib/site"

export default function Navbar() {
  const pathname = usePathname()
  const isHomePage = pathname === "/"
  const [scrolled, setScrolled] = useState(false)
  const [pastHero, setPastHero] = useState(!isHomePage)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const onHashClick = useHashNavigation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
      const hero = document.getElementById("home")
      setPastHero(!isHomePage || !hero || hero.getBoundingClientRect().bottom < 90)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isHomePage])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isMenuOpen) return
    lockScroll()
    return () => unlockScroll()
  }, [isMenuOpen])

  const solid = pastHero || isMenuOpen
  const light = !solid
  const showLogo = pastHero || isMenuOpen
  const desktopLinks = NAV_LINKS.filter((l) => l.name !== "Home" && l.name !== "Contact")

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60]">
        <div
          className={`absolute inset-0 bg-paper transition-opacity duration-500 ${solid && !isMenuOpen ? "opacity-100" : "opacity-0"} ${scrolled && solid && !isMenuOpen ? "border-b border-line" : ""}`}
        />
        <div className="relative flex items-start justify-between gap-4 px-6 py-5 min-[1140px]:items-center md:px-8 md:py-6">
          <Link
            href="/"
            aria-label="Global Apex home"
            onClick={(e) => onHashClick(e, "/#home")}
            className={`whitespace-nowrap shrink-0 font-display text-[17px] leading-none tracking-[0.08em] transition-colors duration-[350ms] md:text-[22px] ${light ? "text-paper" : "text-ink"} ${showLogo ? "" : "pointer-events-none"}`}
          >
            <Letters text="GLOBAL APEX" active={showLogo} />
          </Link>

          <div className="flex flex-col items-end min-[1140px]:flex-row min-[1140px]:items-center min-[1140px]:gap-10">
            <nav className="hidden items-center gap-10 min-[1140px]:flex">
              {desktopLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => onHashClick(e, link.href)}
                  className={`group relative text-[19px] font-medium transition-colors duration-[350ms] ${light ? "text-paper" : "text-ink"}`}
                >
                  <span className="ts-roll">
                    <span>{link.name}</span>
                    <span aria-hidden="true">{link.name}</span>
                  </span>
                </Link>
              ))}
            </nav>

            <div
              className={`transition-all duration-300 ease-ts-inout min-[1140px]:mb-0 min-[1140px]:max-h-none min-[1140px]:overflow-visible min-[1140px]:opacity-100 min-[1140px]:pointer-events-auto ${
                pastHero
                  ? "pointer-events-none mb-0 max-h-0 overflow-hidden opacity-0"
                  : "mb-2 max-h-14 opacity-100"
              }`}
            >
              <RollButton href="/#contact" variant="accent">
                Contact
              </RollButton>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className={`relative flex h-9 w-9 items-center justify-center transition-colors duration-[350ms] min-[1140px]:hidden ${light ? "text-paper" : "text-ink"}`}
            >
              <span className="sr-only">{isMenuOpen ? "Close menu" : "Open menu"}</span>
              <span className="relative flex h-4 w-6 flex-col justify-between">
                <span
                  className={`block h-[2px] w-full origin-center rounded-full bg-current transition-transform duration-300 ease-ts-inout ${
                    isMenuOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[2px] w-full rounded-full bg-current transition-opacity duration-200 ${
                    isMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-[2px] w-full origin-center rounded-full bg-current transition-transform duration-300 ease-ts-inout ${
                    isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-[55] flex flex-col justify-between overflow-y-auto bg-sand px-6 pb-12 pt-24 md:px-8 md:pt-28"
          >
            <nav className="flex flex-col">
              {NAV_LINKS.map((link, i) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => onHashClick(e, link.href, () => setIsMenuOpen(false))}
                  className="group flex items-center justify-between border-t border-line py-4 last:border-b md:py-5"
                >
                  <WordReveal as="span" text={link.name} active delay={350 + i * 70} className="ts-h1 text-ink" />
                  <span className="ts-body tabular-nums">0{i + 1}</span>
                </Link>
              ))}
            </nav>

            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              <div>
                <p className="ts-strong mb-2">Email</p>
                {EMAILS.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="ts-body block hover:text-ink">
                    {email}
                  </a>
                ))}
              </div>
              <div>
                <p className="ts-strong mb-2">Phone</p>
                {PHONES.map((p) => (
                  <a key={p.raw} href={`tel:+${p.raw}`} className="ts-body block hover:text-ink">
                    {p.label}
                  </a>
                ))}
                <p className="ts-body mt-2">{BUSINESS_HOURS}</p>
              </div>
              <div className="flex flex-wrap items-start gap-2 sm:justify-end">
                {SOCIAL_LINKS.map((s) => (
                  <RollButton key={s.name} href={s.href} external={s.href !== "#"} variant="light">
                    {s.name}
                  </RollButton>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
