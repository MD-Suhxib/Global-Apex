"use client"

import Lottie from "lottie-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { WordReveal } from "@/components/site/reveal"
import RollButton from "@/components/site/roll-button"
import { QUOTE_MESSAGE, openWhatsApp } from "@/lib/site"

import browseAnimation from "@/public/animations/Sandy Loading.json"
import selectAnimation from "@/public/animations/select-stone.json"
import consultAnimation from "@/public/animations/Handshake Loop.json"
import deliveryAnimation from "@/public/animations/delivery-installation.json"

const steps = [
  {
    step: "01",
    title: "Browse Our Premium Collection",
    description:
      "Explore our exclusive range of premium granite, marble, and natural stones. Browse through detailed specifications and high-resolution images to find the perfect stone for your luxury projects.",
    animationData: browseAnimation,
  },
  {
    step: "02",
    title: "Select Your Stone",
    description:
      "Choose from our extensive collection of exotic stones. Compare textures, colors, and finishes to select the perfect material that matches your architectural vision and design requirements.",
    animationData: selectAnimation,
  },
  {
    step: "03",
    title: "Consult with Our Experts",
    description:
      "Connect with our stone specialists for personalized consultation. Discuss your project requirements, get expert recommendations, and receive detailed quotes tailored to your specific needs through Whatsapp.",
    animationData: consultAnimation,
  },
  {
    step: "04",
    title: "Global Delivery & Installation",
    description:
      "Experience seamless global delivery of your selected stones. Our team handles secure packaging, international shipping logistics, and can arrange professional installation services worldwide.",
    animationData: deliveryAnimation,
  },
]

export default function Work() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="px-6 pb-16 pt-36 md:px-8 md:pb-24 md:pt-48">
        <div className="grid grid-cols-1 items-end gap-y-6 md:grid-cols-24 md:gap-x-6">
          <div className="md:col-span-11">
            <RollButton onClick={() => window.history.back()} variant="simple" className="mb-10">
              Go Back
            </RollButton>
            <WordReveal as="h1" text="How it works" className="ts-h1 text-ink" />
          </div>
          <div className="md:col-start-18 md:col-end-25 md:text-right">
            <RollButton onClick={() => openWhatsApp(QUOTE_MESSAGE)} variant="accent">
              Get Instant Quote
            </RollButton>
          </div>
        </div>
      </section>

      <section aria-label="Our process" className="px-6 pb-24 md:px-8 md:pb-36">
        <ol className="border-b border-line">
          {steps.map((step, i) => (
            <li key={step.step} className="grid grid-cols-1 gap-y-8 border-t border-line py-10 md:grid-cols-24 md:gap-x-6 md:py-14">
              <span className="ts-h6 tabular-nums text-ink md:col-span-2">{step.step}</span>
              <div className="md:col-start-3 md:col-end-11">
                <WordReveal as="h2" text={step.title} className="ts-h3 text-ink" />
                <WordReveal text={step.description} className="ts-body mt-5 max-w-[46ch]" delay={120} />
              </div>
              <div className={`md:col-start-13 md:col-end-25 ${i % 2 ? "lg:col-start-15" : ""}`}>
                <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-md bg-sand p-6 md:p-10">
                  <Lottie animationData={step.animationData} loop autoplay className="h-full w-full" />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Start your project" className="bg-sand px-6 py-24 md:px-8 md:py-32">
        <div className="grid grid-cols-1 gap-y-8 md:grid-cols-24 md:gap-x-6">
          <div className="md:col-span-7">
            <WordReveal text={"Guaranteed response\nwithin 24 hours."} className="ts-strong" />
          </div>
          <div className="md:col-start-12 md:col-end-25">
            <WordReveal as="h2" text="Ready to start your project?" className="ts-h3 text-ink" />
            <WordReveal
              text="Contact us today to discuss your stone requirements and let us help you bring your vision to life with our premium materials and expert guidance."
              className="ts-body mt-5 max-w-[50ch]"
              delay={120}
            />
            <div className="mt-10 flex flex-wrap gap-3">
              <RollButton href="/#contact" variant="accent">
                Contact Us
              </RollButton>
              <RollButton href="/#projects" variant="light">
                View Catalog
              </RollButton>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
