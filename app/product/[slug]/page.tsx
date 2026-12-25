import Link from "next/link";
import { notFound } from "next/navigation";
import { activeProducts, formatINR, getProduct } from "@/lib/products";
import AddToCartButton from "./AddToCartButton";

export function generateStaticParams() {
  return activeProducts.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="product-detail">
      <div
        className="drape"
        style={{ background: product.drape }}
        role="img"
        aria-label={`${product.name} — photo coming soon`}
      />
      <div>
        <div className="card-category">{product.category}</div>
        <h1>{product.name}</h1>
        <div className="price-row">
          <span className="price" style={{ fontSize: "1.6rem" }}>
            {formatINR(product.price)}
          </span>
          {product.mrp && product.mrp > product.price && (
            <span className="mrp">{formatINR(product.mrp)}</span>
          )}
        </div>
        <p className="desc">{product.description}</p>
        <div className="spec">
          <div>
            <b>Fabric:</b> {product.fabric}
          </div>
          <div>
            <b>Colour:</b> {product.colour}
          </div>
          <div>
            <b>Availability:</b>{" "}
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </div>
        </div>
        <AddToCartButton productId={product.id} disabled={product.stock <= 0} />
        <p style={{ marginTop: 22 }}>
          <Link href="/shop" style={{ color: "var(--maroon)", textDecoration: "underline" }}>
            ← Continue shopping
          </Link>
        </p>
      </div>
    </div>
  );
}
