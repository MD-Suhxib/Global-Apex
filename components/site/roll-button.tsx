"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { MouseEvent, ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"
import { scrollToId } from "@/components/site/smooth-scroll"

type Variant = "accent" | "light" | "dark" | "simple" | "simple-light"

type RollButtonProps = {
  children: string
  href?: string
  onClick?: () => void
  variant?: Variant
  external?: boolean
  icon?: ReactNode
  className?: string
  ariaLabel?: string
}

const shells: Record<Variant, string> = {
  accent: "bg-orchid text-paper rounded-full pl-5 pr-1 py-1 gap-4",
  light: "bg-paper text-ink rounded-full pl-5 pr-1 py-1 gap-4",
  dark: "bg-ink text-paper rounded-full pl-5 pr-1 py-1 gap-4",
  simple: "text-ink gap-3",
  "simple-light": "text-paper gap-3",
}

const icons: Record<Variant, string> = {
  accent: "w-9 h-9 bg-paper text-ink",
  light: "w-9 h-9 bg-ink text-paper",
  dark: "w-9 h-9 bg-paper text-ink",
  simple: "w-7 h-7 bg-orchid text-paper",
  "simple-light": "w-7 h-7 bg-orchid text-paper",
}

export function ArrowIcon({ className = "", size = 16 }: { className?: string; size?: number }) {
  return (
    <span className={`ts-icon ${className}`}>
      <ArrowUpRight size={size} strokeWidth={1.75} />
      <ArrowUpRight size={size} strokeWidth={1.75} />
    </span>
  )
}

/** Turns "/#section" links into smooth scrolls when already on the home page. */
export function useHashNavigation() {
  const pathname = usePathname()
  return (e: MouseEvent, href: string, after?: () => void) => {
    if (pathname === "/" && href.startsWith("/#")) {
      if (scrollToId(href.slice(2))) e.preventDefault()
    }
    after?.()
  }
}

export default function RollButton({
  children,
  href,
  onClick,
  variant = "accent",
  external,
  icon,
  className = "",
  ariaLabel,
}: RollButtonProps) {
  const onHashClick = useHashNavigation()
  const classes = `group inline-flex items-center font-medium text-[16px] md:text-[17px] leading-6 cursor-pointer select-none ${shells[variant]} ${className}`
  const content = (
    <>
      <span className="ts-roll">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {icon ?? <ArrowIcon className={icons[variant]} size={variant.startsWith("simple") ? 14 : 16} />}
    </>
  )

  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} aria-label={ariaLabel}>
        {content}
      </a>
    )
  }

  if (href) {
    return (
      <Link href={href} onClick={(e) => onHashClick(e, href, onClick)} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes} aria-label={ariaLabel}>
      {content}
    </button>
  )
}
