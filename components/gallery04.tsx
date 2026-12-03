"use client"

import GalleryView, { type GalleryImage } from "@/components/site/gallery-view"

const decorImages: GalleryImage[] = [
  { id: 1, name: "Counter-Tops", type: "Stone", image: "/Countertop.jpg" },
  { id: 2, name: "Stone Dining", type: "Stone", image: "/dining01.webp" },
  { id: 3, name: "WashBasin", type: "Stone", image: "/washbasin.jpg" },
  { id: 4, name: "Staircase", type: "Stone", image: "/staircase.jpg" },
  { id: 5, name: "Mirror Frame", type: "Stone", image: "/mirrorup.webp" },
  { id: 6, name: "Marble Vase", type: "Stone", image: "/Vse02.jpg" },
]

export default function Gallery04() {
  return (
    <GalleryView
      title="Premium Stone Decors"
      subtitle="Exclusive stone Decors for your luxury Residence"
      images={decorImages}
    />
  )
}
