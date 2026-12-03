const UNCONFIGURED_VALUE = "REPLACE_WITH";

export async function submitToGoogleSheet(payload: object) {
  const webhookUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL;

  if (!webhookUrl || webhookUrl.includes(UNCONFIGURED_VALUE)) {
    throw new Error(
      "Google Sheets is not configured. Set NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL.",
    );
  }

  const order = payload as {
    orderId: string;
    customer: {
      fullName: string;
      address: string;
      houseNo?: string;
      area?: string;
      city: string;
      zipCode: string;
      phone: string;
      whatsapp?: string;
    };
    items: Array<{
      name: string;
      variant?: string;
      quantity: number;
      unitPrice: number;
      imageSrc: string;
    }>;
  };

  if (
    !order.customer ||
    !Array.isArray(order.items) ||
    order.items.length === 0
  ) {
    throw new Error("Order details are missing.");
  }

  // Convert checkout data into Google Apps Script format
  const sheetPayload = {
    orderId: order.orderId,
    shipping: order.customer,
    items: order.items.map((item) => ({
      name: item.name,
      variant: item.variant || "",
      quantity: item.quantity,
      price: item.unitPrice,
      imageSrc: item.imageSrc,
    })),
  };

  const response = await fetch(webhookUrl, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=UTF-8",
    },
    body: JSON.stringify(sheetPayload),
  });

  // no-cors responses are opaque, so HTTP success cannot be verified here.
  if (response.type !== "opaque" && !response.ok) {
    throw new Error(`Google Sheets returned HTTP ${response.status}.`);
  }
}
