"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SareePhoto from "@/components/SareePhoto";
import {
  arrivingSoonMessage,
  formatINR,
  productDrape,
  type StorefrontProduct,
} from "@/lib/products";
import { borders, productBorder } from "@/lib/borders";
import { deliverySummary, returnsSummary } from "@/lib/storeInfo";
import { fetchProducts } from "@/lib/api";
import { coverPhoto } from "@/lib/modelPhotos";

const NEW_SAREES_SHOWN = 8;

function SareeTile({ product }: { product: StorefrontProduct }) {
  const photo = coverPhoto(product.slug, product.images);
  return (
    <Link className="saree-tile" href={`/product/${product.slug}`}>
      {photo ? (
        <SareePhoto src={photo} alt="" />
      ) : (
        <span
          className="saree-tile-drape"
          style={{ background: productDrape(product) }}
          aria-hidden="true"
        />
      )}
      <span className="saree-tile-name">{product.name}</span>
      <span className="saree-tile-price">
        {formatINR(product.price)}
        {product.mrp && product.mrp > product.price && (
          <span className="mrp">{formatINR(product.mrp)}</span>
        )}
      </span>
      {!product.available && <span className="saree-tile-note">Out of stock</span>}
    </Link>
  );
}

export default function HomePage() {
  // null while live products are loading from the PHP/MySQL API.
  const [products, setProducts] = useState<StorefrontProduct[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchProducts().then((live) => {
      if (!cancelled) setProducts(live);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // The sarees load in above #about and push it down, so go to it again.
  useEffect(() => {
    if (products !== null && window.location.hash === "#about") {
      document.getElementById("about")?.scrollIntoView();
    }
  }, [products]);

  // Only claim a single price while the live catalogue really has one.
  const first = products?.[0];
  const singlePrice =
    first && products.every((p) => p.price === first.price) ? first.price : null;

  const borderGroups = borders
    .map((border) => ({
      ...border,
      count: (products ?? []).filter((p) => productBorder(p) === border.id).length,
    }))
    .filter((border) => border.count > 0);

  return (
    <div className="home">
      <section className="home-hero">
        <div className="home-hero-text">
          <div>
            <p className="tamil" lang="ta">
              புடவை · அழகு · அன்பு
            </p>
            <h1>Cotton sarees with woven gold borders</h1>
            <p>
              Elephants, peacocks and temple peaks on soft cotton.
              {singlePrice !== null && ` Every saree ${formatINR(singlePrice)}.`}
            </p>
            <Link className="btn-block" href="/shop">
              Shop sarees
            </Link>
          </div>
        </div>
        <div className="home-hero-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/home/hero.jpg"
            alt="Wine maroon cotton saree with rows of gold elephants and temple peaks along the border"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-head">
          <h2>New sarees</h2>
          {products !== null && products.length > 0 && (
            <Link href="/shop">See all {products.length}</Link>
          )}
        </div>
        {products === null ? (
          <p className="empty-state">Loading sarees…</p>
        ) : products.length === 0 ? (
          <p className="empty-state">{arrivingSoonMessage}</p>
        ) : (
          // The API lists sarees marked "Featured on home page" first, then newest.
          <div className="saree-grid">
            {products.slice(0, NEW_SAREES_SHOWN).map((product) => (
              <SareeTile key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {borderGroups.length > 0 && (
        <section className="home-section">
          <h2>Choose by border</h2>
          <div className="border-grid">
            {borderGroups.map((border) => (
              <Link className="border-tile" key={border.id} href={`/shop?border=${border.id}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={border.image} alt={border.alt} loading="lazy" />
                <span className="border-tile-row">
                  <span className="border-tile-name">{border.label}</span>
                  <span className="border-tile-count">
                    {border.count} {border.count === 1 ? "saree" : "sarees"}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="home-section home-about" id="about">
        <div className="info-grid">
          <div>
            <h3>Fabric</h3>
            <p>Every page lists the fabric and colour. A blouse piece is not included.</p>
          </div>
          <div>
            <h3>Delivery</h3>
            <p>{deliverySummary}</p>
          </div>
          <div>
            <h3>Returns</h3>
            <p>
              {returnsSummary} <Link href="/delivery-and-returns">Read the full rules</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
