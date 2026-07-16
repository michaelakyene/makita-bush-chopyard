// src/lib/whatsapp/templates.ts
import { RESTAURANT_CONFIG } from "@/lib/constants";

export const whatsappTemplates = {
  orderConfirmation: (order: any) => {
    const items = order.items
      .map(
        (item: any, index: number) =>
          `${index + 1}. ${item.quantity}x ${item.name} — ${RESTAURANT_CONFIG.CURRENCY}${(item.price * item.quantity).toFixed(2)}`,
      )
      .join("\n");

    return ` *NEW ORDER* 
*Order #${order.id.slice(0, 8).toUpperCase()}*
──────────────
*Customer:* ${order.customerName}
*Phone:* ${order.customerPhone || "N/A"}
*Delivery:* ${order.deliveryMethod.toUpperCase()}${order.deliveryAddress ? `\n*Address:* ${order.deliveryAddress}` : ""}
──────────────
*Items*
${items}
──────────────
*Total:* ${RESTAURANT_CONFIG.CURRENCY}${order.total.toFixed(2)}
*Payment:* ${order.paymentMethod.toUpperCase()}
*Notes:* ${order.specialInstructions || "None"}
*Placed:* ${new Date().toLocaleString()}

${RESTAURANT_CONFIG.BUSINESS_NAME}
${RESTAURANT_CONFIG.WHATSAPP_DISPLAY}`;
  },

  orderStatusUpdate: (orderId: string, status: string) => {
    const statusEmojis: Record<string, string> = {
      confirmed: "✅",
      preparing: "👨‍🍳",
      ready: "🍽️",
      "out-for-delivery": "🚚",
      delivered: "🎉",
      pending: "⏳",
      cancelled: "❌",
    };

    return `${statusEmojis[status] || "📋"} *ORDER UPDATE*
*Order #${orderId.slice(0, 8).toUpperCase()}*
──────────────
*Status:* ${status.toUpperCase()}

${RESTAURANT_CONFIG.BUSINESS_NAME}
${RESTAURANT_CONFIG.WHATSAPP_DISPLAY}`;
  },

  customerInfo: (name: string, phone: string) => {
    return `👤 *CUSTOMER INFO*
*Name:* ${name}
*Phone:* ${phone}

${RESTAURANT_CONFIG.BUSINESS_NAME}
${RESTAURANT_CONFIG.WHATSAPP_DISPLAY}`;
  },
};
