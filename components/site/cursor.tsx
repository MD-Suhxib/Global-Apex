"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"

/** Pill cursor that appears over elements marked with data-cursor="Label". */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 1024px)")
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const pos = { x: -100, y: -100 }
    const cur = { x: -100, y: -100 }
    let frame = 0

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      const target = (e.target as Element | null)?.closest?.("[data-cursor]")
      setLabel(target ? target.getAttribute("data-cursor") : null)
    }

    const tick = () => {
      cur.x += (pos.x - cur.x) * 0.18
      cur.y += (pos.y - cur.y) * 0.18
      if (ref.current) ref.current.style.transform = `translate3d(${cur.x + 18}px, ${cur.y - 20}px, 0)`
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    frame = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(frame)
    }
  }, [enabled])

  if (!enabled) return null
  const active = Boolean(label)

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[9998]">
      <div className={`relative flex items-center overflow-hidden rounded-full py-[3px] pl-4 pr-[3px] text-paper ${active ? "is-active" : ""}`}>
        <span
          className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-orchid transition-all duration-[350ms] ease-ts"
          style={{ width: active ? "100%" : 0, height: active ? "100%" : 0, transitionDelay: active ? "0ms" : "150ms" }}
        />
        <span
          className="relative z-10 text-[15px] font-medium transition-all duration-[450ms] ease-ts"
          style={{ opacity: active ? 1 : 0, transitionDelay: active ? "250ms" : "0ms" }}
        >
          {label ?? "View"}
        </span>
        <span className="relative z-10 ml-3 h-7 w-7 overflow-hidden rounded-full">
          <span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper transition-all duration-[450ms] ease-ts"
            style={{ width: active ? "100%" : 0, height: active ? "100%" : 0, transitionDelay: active ? "150ms" : "0ms" }}
          />
          <ArrowUpRight
            size={13}
            strokeWidth={2}
            className="absolute left-1/2 top-1/2 text-ink transition-all duration-[450ms] ease-ts"
            style={{
              transform: active ? "translate(-50%, -50%)" : "translate(-150%, 50%)",
              opacity: active ? 1 : 0,
              transitionDelay: active ? "150ms" : "0ms",
            }}
          />
        </span>
      </div>
    </div>
  )
}
