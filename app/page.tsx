import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { activeProducts, categories } from "@/lib/products";

const categoryDrapes: Record<string, string> = {
  Silk: "linear-gradient(140deg,#7a0f2b,#b02a4a 55%,#d4a24a)",
  Cotton: "linear-gradient(140deg,#0f5b57,#1b8a7d 55%,#e8cf9a)",
  "Daily Wear": "linear-gradient(140deg,#31456e,#5b7bb4 55%,#d9c7e7)",
  Festive: "linear-gradient(140deg,#5b1a7a,#9b3fa8 55%,#e8a13f)",
};

const categoryBlurb: Record<string, string> = {
  Silk: "Rich weaves and golden zari for weddings and grand occasions.",
  Cotton: "Soft, breathable cottons in fresh colours for all-day comfort.",
  "Daily Wear": "Easy, elegant sarees for office, errands and everything between.",
  Festive: "Statement drapes with shimmer for celebrations big and small.",
};

export default function HomePage() {
  const featured = activeProducts.filter((p) => p.featured);
  return (
    <>
      <div className="hero">
        <div className="tamil">புடவை · அழகு · அன்பு</div>
        <h1>
          Drape yourself in
          <br />
          <em>colour, grace &amp; joy</em>
        </h1>
        <p>
          Silk that shimmers, cotton that breathes, and everyday sarees that feel
          like a hug — handpicked for you at SareeVibes.com.
        </p>
        <Link className="btn" href="/shop">
          Shop Sarees
        </Link>
        <Link className="btn ghost" href="/shop?category=Silk">
          Silk Collection
        </Link>
      </div>

      <section>
        <div className="kicker">Our Collections</div>
        <h2 className="section-title">Sarees for every mood</h2>
        <p className="sub">
          From temple mornings to wedding evenings — a drape for every woman, every day.
        </p>
        <div className="grid">
          {categories.map((category) => (
            <article className="card" key={category}>
              <Link href={`/shop?category=${encodeURIComponent(category)}`}>
                <div
                  className="drape"
                  style={{ background: categoryDrapes[category] }}
                  aria-hidden="true"
                />
              </Link>
              <div className="card-body">
                <h3>{category} Sarees</h3>
                <p style={{ color: "var(--muted)", lineHeight: 1.55, marginBottom: 16 }}>
                  {categoryBlurb[category]}
                </p>
                <Link
                  className="btn btn-small"
                  href={`/shop?category=${encodeURIComponent(category)}`}
                >
                  Browse {category}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="kicker">Handpicked</div>
        <h2 className="section-title">Featured sarees</h2>
        <p className="sub">
          A first look at the opening collection. Sample products shown while the
          real catalogue is being loaded.
        </p>
        <div className="grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
