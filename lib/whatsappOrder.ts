import { formatINR } from "./products";
import { whatsapp } from "./storeInfo";

export interface OrderItem {
  name: string;
  price: number;
  qty: number;
}

/** Delivery is free for orders of more than this many sarees. */
const FREE_DELIVERY_ABOVE = 2;

// TODO(owner): state the charge for smaller orders once it is decided.
export function deliveryNote(items: OrderItem[]): string {
  const sarees = items.reduce((n, i) => n + i.qty, 0);
  return sarees > FREE_DELIVERY_ABOVE
    ? "Free delivery (above 2 sarees)."
    : "Delivery charge to be confirmed on WhatsApp. Free delivery above 2 sarees.";
}

/** wa.me link that opens a chat with the order typed in; the customer sends it. */
export function whatsappOrderUrl(items: OrderItem[]): string {
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const message = [
    "Hello SareeVibes, I would like to order:",
    "",
    ...items.map((i, n) => `${n + 1}. ${i.name} - Qty ${i.qty} x ${formatINR(i.price)} each`),
    "",
    `Total: ${formatINR(total)}`,
    deliveryNote(items),
  ].join("\n");
  return `${whatsapp.url}?text=${encodeURIComponent(message)}`;
}

/** wa.me link with a short greeting, for "Order on WhatsApp" when no saree is chosen yet. */
export function whatsappHelloUrl(): string {
  const message = "Hello SareeVibes, I would like to order a saree.";
  return `${whatsapp.url}?text=${encodeURIComponent(message)}`;
}
