"use client"

import GalleryView, { type GalleryImage } from "@/components/site/gallery-view"

const marbleImages: GalleryImage[] = [
  { id: 1, name: "Calacatta Marble", type: "Marble", image: "/Calacatta-marble.jpg" },
  { id: 2, name: "Black Marble", type: "Marble", image: "/Black-marble.jpg" },
  { id: 3, name: "Emperador Dark Marble", type: "Marble", image: "/Emp-marble.jpg" },
  { id: 4, name: "Crema Marfil Marble", type: "Marble", image: "/Crema Marfil.jpg" },
  { id: 5, name: "Green Marble", type: "Marble", image: "/Green-Marble.jpg" },
  { id: 6, name: "Marquina Black", type: "Marble", image: "/Marquina-black.jpg" },
  // { id: 7, name: "Katni Marble", type: "Marble", image: "/katni.jpg" },
]

export default function Gallery03() {
  return (
    <GalleryView
      title="Luxurious Marble Collection"
      subtitle="Exquisite marble selections for premium projects"
      images={marbleImages}
    />
  )
}
