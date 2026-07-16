// src/lib/whatsapp/client.ts
import { whatsappTemplates } from "./templates";
import { RESTAURANT_CONFIG } from "@/lib/constants";

export function generateOrderMessage(order: any): string {
  return whatsappTemplates.orderConfirmation(order);
}

export function sendOrderToWhatsApp(order: any): void {
  const message = generateOrderMessage(order);
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${RESTAURANT_CONFIG.WHATSAPP_NUMBER}?text=${encodedMessage}`;
  window.open(whatsappUrl, "_blank");
}
