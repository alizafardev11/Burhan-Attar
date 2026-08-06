import { WhatsAppOrderDetails } from "@/types/product";
import { STORE_CONFIG } from "./constants";
import { formatPKR } from "./utils";

export function generateWhatsAppOrderLink(details: WhatsAppOrderDetails): string {
  const variantText = details.selectedVariant ? `\n🔸 *Variant/Size:* ${details.selectedVariant}` : "";
  const totalAmount = details.price * details.quantity;

  const message = `✨ *NEW ORDER - ${STORE_CONFIG.fullName.toUpperCase()}* ✨
----------------------------------------
🛍️ *Product:* ${details.productName}${variantText}
🔢 *Quantity:* ${details.quantity}
💰 *Total Amount:* ${formatPKR(totalAmount)} (Cash on Delivery)

👤 *Customer Name:* ${details.customerName}
📱 *Phone Number:* ${details.customerPhone}
🏙️ *City:* ${details.city}
📍 *Delivery Address:* ${details.address}
----------------------------------------
Please confirm my order and share courier dispatch details! Thank you.`;

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodedMessage}`;
}

export function generateQuickWhatsAppInquiryLink(productName?: string): string {
  const message = productName
    ? `Assalamu Alaikum! I am interested in ordering "*${productName}*" from Al-Burhan. Could you please share more details or availability?`
    : `Assalamu Alaikum! I would like to inquire about Al-Burhan products and nationwide delivery.`;

  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
