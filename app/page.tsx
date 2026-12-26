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
import { whatsappHelloUrl } from "@/lib/whatsappOrder";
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

  // "₹1,800" in the hero: the real price when every saree costs the same,
  // otherwise "from" the lowest price. null while loading (placeholder text is hidden).
  const lowest = products && products.length > 0 ? Math.min(...products.map((p) => p.price)) : null;
  const heroPrice =
    singlePrice !== null ? formatINR(singlePrice) : lowest !== null ? `from ${formatINR(lowest)}` : null;

  const borderGroups = borders
    .map((border) => ({
      ...border,
      count: (products ?? []).filter((p) => productBorder(p) === border.id).length,
    }))
    .filter((border) => border.count > 0);

  return (
    <div className="home">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-weave" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">
              <span className="hero-tamil" lang="ta">
                புடவை · அழகு · அன்பு
              </span>
              <span className="hero-hook">
                Cotton sarees with woven gold borders
                <span className="hero-price" style={heroPrice === null ? { visibility: "hidden" } : undefined}>
                  {" "}
                  &mdash; {heroPrice ?? "₹1,800"}
                </span>
              </span>
            </h1>
            <p className="hero-sub">
              Elephants, peacocks and temple peaks on soft cotton.
            </p>
            <div className="hero-ctas">
              <Link className="hero-btn hero-btn-primary" href="/shop">
                Shop sarees
              </Link>
              <a
                className="hero-btn hero-btn-ghost"
                href={whatsappHelloUrl()}
                target="_blank"
                rel="noopener"
              >
                Order on WhatsApp
              </a>
            </div>
            <p className="hero-trust">
              7-day delivery <span aria-hidden="true">·</span> Free delivery above 2
              sarees <span aria-hidden="true">·</span> Blouse piece not included
            </p>
          </div>
          <div className="hero-collage">
            <figure className="hero-panel hero-panel-large">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/home/hero-model-teal.webp"
                width={630}
                height={1120}
                fetchPriority="high"
                alt="A woman in a teal blue cotton saree with a gold woven border, smiling"
              />
            </figure>
            <figure className="hero-panel hero-panel-a">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/home/hero-model-magenta.webp"
                width={440}
                height={573}
                loading="lazy"
                alt="A woman in a magenta cotton saree with a navy peacock border"
              />
            </figure>
            <figure className="hero-panel hero-panel-b">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/home/hero-model-mustard.webp"
                width={440}
                height={573}
                loading="lazy"
                alt="A woman in a mustard cotton saree with a navy elephant border"
              />
            </figure>
          </div>
        </div>
        <div className="hero-weave" aria-hidden="true" />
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
