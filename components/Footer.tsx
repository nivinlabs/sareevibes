import Link from "next/link";
import { address, whatsapp } from "@/lib/storeInfo";

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-contact">
          <h2>Ask us before you buy</h2>
          <p>Want another photo or a closer look at the border? Send us a message.</p>
          <a className="btn-block btn-block-small" href={whatsapp.url}>
            WhatsApp {whatsapp.display}
          </a>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <Link href="/shop">All sarees</Link>
          <Link href="/delivery-and-returns">Delivery and returns</Link>
          <Link href="/privacy">Privacy policy</Link>
        </nav>
      </div>
      <p className="footer-legal">
        © {new Date().getFullYear()} SareeVibes{address ? ` · ${address}` : ""}
      </p>
    </footer>
  );
}
