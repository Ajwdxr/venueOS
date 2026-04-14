"use client";

import Image from "next/image";
import { useState } from "react";
import { Modal } from "@/components/ui/Modal";

export function VenueGallery({ images, name }: { images: string[]; name: string }) {
  const [selected, setSelected] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      <div className="space-y-4">
        <div className="relative h-[60vh] overflow-hidden rounded-[36px] border border-white/10">
          <Image src={images[selected]} alt={name} fill className="object-cover" />
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,26,0.08),rgba(10,14,26,0.52))]"
            aria-label={`Open ${name} gallery`}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-4">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelected(index)}
              className={`relative h-24 overflow-hidden rounded-[22px] border ${selected === index ? "border-[rgba(201,168,76,0.55)]" : "border-white/10"}`}
            >
              <Image src={image} alt={`${name} view ${index + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      <Modal open={lightboxOpen} onClose={() => setLightboxOpen(false)} title={name} className="max-w-5xl">
        <div className="relative h-[70vh] overflow-hidden rounded-[28px]">
          <Image src={images[selected]} alt={name} fill className="object-cover" />
        </div>
      </Modal>
    </>
  );
}
