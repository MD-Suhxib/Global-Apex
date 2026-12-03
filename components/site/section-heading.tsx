import { WordReveal } from "@/components/site/reveal"

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
}

export default function SectionHeading({ eyebrow, title, subtitle, className = "" }: SectionHeadingProps) {
  return (
    <div className={`px-6 md:px-8 ${className}`}>
      {eyebrow && (
        <WordReveal
          text={eyebrow}
          className="mb-4 text-[12px] font-semibold tracking-[0.28em] text-orchid md:text-[13px]"
        />
      )}
      <WordReveal
        as="h2"
        text={title}
        delay={80}
        className="font-display text-[clamp(36px,6vw,88px)] font-bold uppercase leading-[0.95] tracking-[0.01em] text-ink"
      />
      {subtitle && (
        <WordReveal
          text={subtitle}
          delay={160}
          className="mt-5 max-w-[46ch] text-[16px] leading-relaxed text-ink/70 md:text-[18px]"
        />
      )}
    </div>
  )
}
