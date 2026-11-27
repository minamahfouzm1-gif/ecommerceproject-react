"use client";

import { useState } from "react";

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div>
      {/* Main Image */}
      <div className="h-95 w-full overflow-hidden rounded-lg bg-white">
        <img
          src={selectedImage}
          alt={title}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Thumbnails */}
      <div className="mt-2 flex gap-2 overflow-x-auto">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setSelectedImage(src)}
            className={`h-20 w-18 shrink-0 cursor-pointer overflow-hidden rounded-md border-2 bg-white transition-all sm:h-24 sm:w-16 ${
              selectedImage === src
                ? "border-green-600 shadow-sm"
                : "border-transparent opacity-60 hover:border-gray-300 hover:opacity-100"
            }`}
          >
            <img
              src={src}
              alt={`${title} preview ${index + 1}`}
              className="h-full w-full object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
