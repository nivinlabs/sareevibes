import type { Metadata } from "next";
import Link from "next/link";
import { address, whatsapp } from "@/lib/storeInfo";

export const metadata: Metadata = {
  title: "Privacy policy — SareeVibes",
  description: "What information the SareeVibes website uses, and why.",
};

/*
 * Describes only what the site does today. Update it when any of these change:
 * TODO(owner): registered business name and address.
 * TODO: online checkout (name, phone, address, payment provider, retention).
 * TODO: customer accounts, analytics or advertising tools.
 */
export default function PrivacyPage() {
  return (
    <article className="legal-page">
      <h1>Privacy policy</h1>
      <p>
        SareeVibes is a small saree shop. This page explains what information this website
        uses when you visit it.
      </p>

      <h2>Browsing the shop</h2>
      <p>
        You can look at our sarees without an account and without giving us your name, phone
        number or address. We do not use advertising or analytics trackers on this website.
      </p>

      <h2>Your cart</h2>
      <p>
        The sarees you add to your cart are saved in your own browser, so they are still
        there when you come back. It is not sent to us unless you
        choose “Order on WhatsApp”, which types your order into a message for you to send. You can clear it by removing
        the sarees or by clearing this site&apos;s data in your browser.
      </p>

      <h2>Cookies</h2>
      <p>
        We do not set cookies for shoppers. The private seller area uses one cookie to keep
        the seller logged in.
      </p>

      <h2>Messaging us on WhatsApp</h2>
      <p>
        If you message us, we receive your phone number, your WhatsApp profile name and
        whatever you send, and use them to answer you and to help with your saree. WhatsApp
        handles your messages under its own privacy policy.
      </p>

      <h2>Website hosting</h2>
      <p>
        This website runs on servers provided by a hosting company. Like most websites, those
        servers may record technical details of each visit, such as IP address, browser type
        and the time of the visit, to keep the site working and secure.
      </p>

      <h2>Orders and payments</h2>
      <p>
        Orders are placed by messaging us on WhatsApp. We use the details you share there to
        handle your order. Online checkout is not open yet, so this website itself does not
        collect delivery or payment details. We will update this page before that changes.
      </p>

      <h2>Contact</h2>
      <p>
        For questions about your privacy, message us on{" "}
        <a href={whatsapp.url}>WhatsApp {whatsapp.display}</a>.
      </p>
      {address && <p>{address}</p>}

      <p>
        <Link href="/shop">Browse sarees</Link>
      </p>
    </article>
  );
}
