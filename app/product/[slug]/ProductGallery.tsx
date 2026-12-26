"use client";

import { useState } from "react";
import SareePhoto from "@/components/SareePhoto";
import { MODEL_PHOTO_CAPTION } from "@/lib/modelPhotos";

/**
 * Product photo gallery. `photos[0]` is the seller's original photo and is
 * shown first. `modelSrc`, when present, is the extra styling photo shown
 * on a model. With a single photo this renders exactly as before.
 */
export default function ProductGallery({
  photos,
  modelSrc,
  name,
}: {
  photos: string[];
  modelSrc?: string;
  name: string;
}) {
  const all = modelSrc ? [...photos, modelSrc] : photos;
  const [index, setIndex] = useState(0);
  const current = all[index] ?? all[0];
  const isModel = modelSrc !== undefined && current === modelSrc;

  return (
    <div className="product-photo">
      {isModel ? (
        <>
          <span className="model-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current} alt={`${name} draped on a model`} />
          </span>
          <p className="model-caption">{MODEL_PHOTO_CAPTION}</p>
        </>
      ) : (
        <SareePhoto src={current} alt={name} eager />
      )}
      {all.length > 1 && (
        <div className="gallery-thumbs" role="group" aria-label="Product photos">
          {all.map((src, i) => (
            <button
              type="button"
              key={src}
              className={"gallery-thumb" + (i === index ? " active" : "")}
              aria-label={src === modelSrc ? "View on model" : `View photo ${i + 1}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
      <a href={current} target="_blank" rel="noopener">
        See the full photo
      </a>
    </div>
  );
}
