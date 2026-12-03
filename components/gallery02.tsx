"use client"

import GalleryView, { type GalleryImage } from "@/components/site/gallery-view"

const roughBlockImages: GalleryImage[] = [
  { id: 1, name: "Black Granite Raw Block", type: "Granite", image: "/black Quarry.jpg" },
  { id: 2, name: "Leather Finish", type: "Granite", image: "/leatherf.jpg" },
  { id: 3, name: "Lapotra Finish", type: "Granite", image: "/lapotra2.png" },
  { id: 4, name: "Grey Honed", type: "Granite", image: "/grey honed.png" },
  { id: 5, name: "Honed Finish", type: "Granite", image: "/honed.png" },
  { id: 6, name: "Absolute Black Flamed", type: "Granite", image: "/Absoluteb-flamed.png" },
  { id: 7, name: "Flaming Finish", type: "Granite", image: "/flaming.png" },
  { id: 8, name: "50 mm Garden Blocks", type: "Granite", image: "/50mmG.png" },
  { id: 9, name: "Cobbal Stone Garden area", type: "Granite", image: "/Cobbal-garden.jpg" },
  { id: 10, name: "Cobbal Stone Driveway area", type: "Granite", image: "/Cobbal-new.jpg" },
]

export default function Gallery02() {
  return (
    <GalleryView
      title="Granite Rough Blocks Collection"
      subtitle="Exquisite granite rough blocks for premium projects"
      images={roughBlockImages}
    />
  )
}
