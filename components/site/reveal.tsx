"use client"

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react"
import { useInView } from "framer-motion"

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect

function useReveal<T extends Element>(active?: boolean, amount = 0.2) {
  const ref = useRef<T>(null)
  const inView = useInView(ref, { once: true, amount })
  // Wait one frame after mount so the hidden state is painted before transitioning in.
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setArmed(true)))
    return () => cancelAnimationFrame(id)
  }, [])
  return { ref, isIn: armed && (active ?? inView) }
}

type WordRevealProps = {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  /** Controls the reveal manually (tabs, hero slides). Falls back to scroll-into-view. */
  active?: boolean
}

export function WordReveal({ text, as: Tag = "p", className = "", delay = 0, active }: WordRevealProps) {
  const { ref, isIn } = useReveal<HTMLElement>(active)
  const lines = text.split("\n")
  let index = 0

  return (
    <Tag
      ref={ref}
      aria-label={text.replace(/\n/g, " ")}
      className={`ts-words ${isIn ? "is-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true">
          {line.split(" ").filter(Boolean).map((word) => {
            const i = index++
            return (
              <span key={i} className="ts-word" style={{ "--i": i, "--r": (i * 5 + 3) % 7 } as CSSProperties}>
                <span>{word}&nbsp;</span>
              </span>
            )
          })}
          {li < lines.length - 1 && <br />}
        </span>
      ))}
    </Tag>
  )
}

type MediaRevealProps = {
  src?: string
  alt?: string
  className?: string
  imgClassName?: string
  delay?: number
  eager?: boolean
  active?: boolean
  children?: ReactNode
}

export function MediaReveal({ src, alt, className = "", imgClassName = "", delay = 0, eager, active, children }: MediaRevealProps) {
  const { ref, isIn } = useReveal<HTMLDivElement>(active, 0.15)

  return (
    <div ref={ref} className={`ts-media ${isIn ? "is-in" : ""} ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      <div className="ts-media-inner">
        {children ?? <img src={src} alt={alt ?? ""} loading={eager ? "eager" : "lazy"} decoding="async" className={imgClassName} />}
      </div>
    </div>
  )
}

type LettersProps = {
  text: string
  className?: string
  style?: CSSProperties
  delay?: number
  active?: boolean
}

export function Letters({ text, className = "", style, delay = 0, active }: LettersProps) {
  const { ref, isIn } = useReveal<HTMLSpanElement>(active, 0.4)

  return (
    <span
      ref={ref}
      aria-label={text}
      className={`ts-letters ${isIn ? "is-in" : ""} ${className}`}
      style={{ ...style, "--d": `${delay}ms` } as CSSProperties}
    >
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden="true">
          <span style={{ "--i": i } as CSSProperties}>{ch === " " ? "\u00A0" : ch}</span>
        </span>
      ))}
    </span>
  )
}

/** Scales a single line of text so it spans exactly the width of its container. */
export function FitText({ children, className = "" }: { children: ReactNode; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<number | null>(null)

  useIsoLayoutEffect(() => {
    const wrap = wrapRef.current
    const text = textRef.current
    if (!wrap || !text) return

    const fit = () => {
      text.style.fontSize = "100px"
      const next = Math.floor((100 * wrap.clientWidth * 100) / text.scrollWidth) / 100
      text.style.fontSize = `${next}px`
      setSize(next)
    }

    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(wrap)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={wrapRef} className={`w-full ${className}`}>
      <div
        ref={textRef}
        className="inline-block whitespace-nowrap leading-[0.9]"
        style={{ fontSize: size ? `${size}px` : "10vw", visibility: size ? "visible" : "hidden" }}
      >
        {children}
      </div>
    </div>
  )
}
