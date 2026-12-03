"use client"

import GalleryView, { type GalleryImage } from "@/components/site/gallery-view"

const graniteImages: GalleryImage[] = [
  { id: 1, name: "Black Galaxy", type: "Granite", image: "/Black-Galaxy.jpg" },
  { id: 2, name: "Viscon White", type: "Granite", image: "/Viscon White.jpg" },
  { id: 3, name: "Black Forest", type: "Granite", image: "/black forest.jpg" },
  { id: 4, name: "Sira Grey", type: "Granite", image: "/Sira-Grey.webp" },
  { id: 5, name: "Steel Grey", type: "Granite", image: "/Steel G.jpg" },
  { id: 6, name: "Tan Brown", type: "Granite", image: "/tan-brown.jpg" },
  { id: 7, name: "Absolute Black", type: "Granite", image: "/Absolute-black.jpg" },
  { id: 8, name: "Kashmir White", type: "Granite", image: "/kashmir white.jpg" },
  { id: 9, name: "Black Pearl", type: "Granite", image: "/black-pearl.jpg" },
  { id: 10, name: "Hassan Green", type: "Granite", image: "/Hassan Green.jpg" },
  { id: 11, name: "Ilkal Red", type: "Granite", image: "/ilkal red.jpg" },
  { id: 12, name: "Lakha Red", type: "Granite", image: "/Lakha-Red.jpg" },
  { id: 13, name: "Cherry Brown", type: "Granite", image: "/Cherry brown.jpg" },
  { id: 14, name: "Fish Black", type: "Granite", image: "/FISH B.jpg" },
  { id: 15, name: "Alaska White", type: "Granite", image: "/Alaska-white.jpg" },
  { id: 16, name: "Himalayan Blue", type: "Granite", image: "/himalayan b.png" },
  { id: 17, name: "Paradise Bash", type: "Granite", image: "/paradise bash.jpg" },
  { id: 18, name: "Red Multy", type: "Granite", image: "/red multy.jpg" },
  { id: 19, name: "Lavender Blue", type: "Granite", image: "/lavender.jpg" },
  { id: 20, name: "Imperial Gold", type: "Granite", image: "/imperial g.jpg" },
  { id: 21, name: "Alaska Gold", type: "Granite", image: "/Alashka Gold.jpg" },
  { id: 22, name: "Asian Red", type: "Granite", image: "/Asian Red.jpeg" },
  { id: 23, name: "Adhonic Brown", type: "Granite", image: "/AD brown.jpg" },
  { id: 24, name: "Moon White", type: "Granite", image: "/Moon White.jpg" },
]

export default function Gallery() {
  return (
    <GalleryView
      title="Premium Granite Collection"
      subtitle="Handpicked granite selections from around the world"
      images={graniteImages}
    />
  )
}
