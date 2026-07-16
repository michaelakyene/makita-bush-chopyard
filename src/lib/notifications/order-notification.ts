// src/lib/notifications/order-notification.ts
import { RESTAURANT_CONFIG } from "@/lib/constants";
import { generateOrderMessage } from "@/lib/whatsapp/client";

export interface OrderData {
  id: string;
  customerName: string;
  customerPhone?: string | null;
  items: Array<{ name: string; quantity: number; price: number }>;
  total: number;
  deliveryMethod: string;
  deliveryAddress?: string | null;
  paymentMethod: string;
  specialInstructions?: string | null;
  isGuest?: boolean;
}

export function getWhatsAppLink(order: OrderData): string {
  const message = generateOrderMessage(order);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${RESTAURANT_CONFIG.WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export async function notifyStaffAboutOrder(
  order: OrderData,
): Promise<{ success: boolean; link?: string; message?: string }> {
  try {
    const link = getWhatsAppLink(order);

    console.log("📱 WhatsApp notification generated");
    console.log("📝 Message:", generateOrderMessage(order));

    return {
      success: true,
      link,
      message: "WhatsApp link generated successfully",
    };
  } catch (error) {
    console.error("Failed to generate WhatsApp link:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export function openWhatsApp(order: OrderData): void {
  const link = getWhatsAppLink(order);
  window.open(link, "_blank");
}
