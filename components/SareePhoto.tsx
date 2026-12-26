/**
 * Saree photo, 4:5, zoomed in on the fabric and border so the shop shelves
 * and table at the edges of the seller's photos stay out of view. The
 * uploaded file itself is untouched. Plain <img>: photos come from
 * /api/image.php on shared hosting, and next/image needs a server.
 */
export default function SareePhoto({
  src,
  alt,
  eager,
}: {
  src: string;
  alt: string;
  eager?: boolean;
}) {
  return (
    <span className={"saree-photo" + (src.startsWith("/models/") ? " is-model" : "")}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} />
    </span>
  );
}
