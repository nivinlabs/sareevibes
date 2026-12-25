import type { Metadata } from "next";
import { deliverySummary, whatsapp } from "@/lib/storeInfo";

export const metadata: Metadata = {
  title: "Delivery and returns — SareeVibes",
  description: "How long delivery takes, and how to return or replace a saree.",
};

// Owner-approved wording: do not change the terms without checking with the owner.
// TODO(owner): state the delivery charge for 1 or 2 sarees once it is decided.
export default function DeliveryAndReturnsPage() {
  return (
    <article className="legal-page">
      <h1>Delivery and returns</h1>

      <h2>Delivery</h2>
      <p>{deliverySummary}</p>

      <h2>If your saree arrives damaged or different</h2>
      <p>
        If your saree arrives damaged or different from what you ordered, message us on
        WhatsApp within 48 hours of delivery with a photo. We will replace it or refund you in
        full, including delivery charges.
      </p>

      <h2>If you change your mind</h2>
      <p>
        For any other reason, you may return an unused, unwashed saree in its original
        condition within 7 days of delivery. Please message us on WhatsApp first. Return
        shipping for change-of-mind returns is paid by the customer.
      </p>

      <h2>Refunds</h2>
      <p>
        Refunds are sent to your original payment method within 5–7 business days after we
        receive and check the returned saree.
      </p>

      <h2>Colours</h2>
      <p>
        Slight colour variation due to screen settings and photography is not considered a
        defect.
      </p>

      <h2>Message us</h2>
      <p>
        <a href={whatsapp.url}>WhatsApp {whatsapp.display}</a>
      </p>
    </article>
  );
}
