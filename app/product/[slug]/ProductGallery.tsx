"use client";

import { useState } from "react";
import SareePhoto from "@/components/SareePhoto";
import { MODEL_PHOTO_CAPTION, type PhotoItem } from "@/lib/modelPhotos";

/**
 * Product photo gallery in the seller's saved order (the first photo is the
 * one selected). A model/styling photo can sit anywhere in the list; it is
 * always shown with its "digitally created" caption.
 */
export default function ProductGallery({
  photos,
  name,
}: {
  photos: PhotoItem[];
  name: string;
}) {
  const [index, setIndex] = useState(0);
  const current = photos[index] ?? photos[0];

  return (
    <div className="product-photo">
      {current.isModel ? (
        <>
          <span className="model-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={`${name} draped on a model`} />
          </span>
          <p className="model-caption">{MODEL_PHOTO_CAPTION}</p>
        </>
      ) : (
        <SareePhoto src={current.src} alt={name} eager />
      )}
      {photos.length > 1 && (
        <div className="gallery-thumbs" role="group" aria-label="Product photos">
          {photos.map((item, i) => (
            <button
              type="button"
              key={item.src}
              className={"gallery-thumb" + (i === index ? " active" : "")}
              aria-label={item.isModel ? "View on model" : `View photo ${i + 1}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <a href={current.src} target="_blank" rel="noopener">
        See the full photo
      </a>
    </div>
  );
}
