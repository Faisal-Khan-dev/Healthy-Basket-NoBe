"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckoutSteps } from "@/components/sections/CheckoutSteps";
import { ShippingForm, ShippingData } from "@/components/sections/ShippingForm";
import { CashOnDelivery } from "@/components/sections/CashOnDelivery";
import {
  OrderSummary,
  CheckoutProduct,
} from "@/components/sections/CheckoutOrderSummary";
import { useCart } from "@/context/CartContext";
import { ShoppingBag } from "lucide-react";
import { submitToGoogleSheet } from "@/lib/client-notifications";

const SHIPPING_STORAGE_KEY = "hb_checkout_shipping_v1";
const SHIPPING_FEE = 300

interface OrderPayload {
  orderId: string;
  recordType: "order";
  createdAt: string;
  customer: ShippingData;
  paymentMethod: "Cash on Delivery";
  items: Array<{
    name: string;
    variant: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    imageSrc: string;
  }>;
  subtotal: number;
  shippingFee: number;
  total: number;
}

interface PendingOrder {
  order: OrderPayload;
<<<<<<< HEAD
  sheetAttempted: boolean;
  supabaseSubmitted: boolean;
=======
  sheetSubmitted: boolean;
>>>>>>> d273f069efc9ce8c38650b25ca58c4c4e32db87c
}

const EMPTY_SHIPPING_INFO: ShippingData = {
  fullName: "",
  address: "",
  houseNo: "",
  area: "",
  city: "",
  zipCode: "",
  phone: "",
  whatsapp: "",
};

function parseShippingInfo(raw: string): ShippingData {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("Saved customer details have an invalid format.");
  }

  const saved = parsed as Record<string, unknown>;
  const requiredFields = [
    "fullName",
    "address",
    "city",
    "zipCode",
    "phone",
    "whatsapp",
  ] as const;
  if (!requiredFields.every((field) => typeof saved[field] === "string")) {
    throw new Error("Saved customer details are incomplete.");
  }

  return {
    fullName: saved.fullName as string,
    address: saved.address as string,
    houseNo: typeof saved.houseNo === "string" ? saved.houseNo : "",
    area: typeof saved.area === "string" ? saved.area : "",
    city: saved.city as string,
    zipCode: saved.zipCode as string,
    phone: saved.phone as string,
    whatsapp: saved.whatsapp as string,
  };
}

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();
  const [checkoutError, setCheckoutError] = useState("");
  const [storageError, setStorageError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrderId, setSubmittedOrderId] = useState("");
  const [pendingOrder, setPendingOrder] = useState<PendingOrder | null>(null);
  const [shippingInfo, setShippingInfo] =
    useState<ShippingData>(EMPTY_SHIPPING_INFO);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SHIPPING_STORAGE_KEY);
      if (saved) {
        // Restore browser-only details after the server-rendered form hydrates.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setShippingInfo(parseShippingInfo(saved));
      }
    } catch (error) {
      setStorageError(
        error instanceof Error
          ? `${error.message} Please re-enter your details.`
          : "Saved details could not be loaded. Please re-enter them.",
      );
    }
  }, []);

  const handleShippingChange = (data: ShippingData) => {
    setShippingInfo(data);
    try {
      localStorage.setItem(SHIPPING_STORAGE_KEY, JSON.stringify(data));
      setStorageError("");
    } catch {
      setStorageError(
        "Your details could not be saved in this browser. Check your browser storage settings.",
      );
    }
  };

  // Transform cart context data structures safely to visual components specs
  const checkoutItems: CheckoutProduct[] = items.map((item) => ({
    name: item.name,
    variant: item.variant,
    quantity: item.quantity,
    price: item.price,
    imageSrc: item.imageSrc,
  }));

<<<<<<< HEAD
 
const handleCheckoutSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  if (isSubmitting) return;

  setCheckoutError("");
  setIsSubmitting(true);

  const currentPendingOrder: PendingOrder = pendingOrder || {
    sheetAttempted: false,
    supabaseSubmitted: false,
    order: {
      orderId: `HB-${Date.now().toString(36).toUpperCase()}`,
      recordType: "order",
      createdAt: new Date().toISOString(),
      customer: shippingInfo,
      paymentMethod: "Cash on Delivery",
      items: checkoutItems.map((item) => ({
        name: item.name,
        variant: item.variant || "",
        quantity: item.quantity,
        unitPrice: item.price,
        lineTotal: item.price * item.quantity,
        imageSrc: item.imageSrc,
      })),
      subtotal: totalPrice,
      shippingFee: SHIPPING_FEE,
      total: totalPrice + SHIPPING_FEE,
    },
  };

  const { order } = currentPendingOrder;

  try {
    const results = await Promise.allSettled([
      currentPendingOrder.sheetAttempted
        ? Promise.resolve()
        : submitToGoogleSheet(order),

      currentPendingOrder.supabaseSubmitted
        ? Promise.resolve()
        : (async () => {
            const response = await fetch("/api/orders", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(order),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
              throw new Error(
                data.error || "Could not save order in Supabase.",
              );
            }

            return data;
          })(),
    ]);

    const sheetAttempted =
      currentPendingOrder.sheetAttempted || results[0].status === "fulfilled";

    const supabaseSubmitted =
      currentPendingOrder.supabaseSubmitted ||
      results[1].status === "fulfilled";

    const failures: string[] = [];

    if (!sheetAttempted && results[0].status === "rejected") {
      failures.push(
        `Google Sheets: ${
          results[0].reason instanceof Error
            ? results[0].reason.message
            : "Request failed"
        }`,
      );
    }

    if (!supabaseSubmitted && results[1].status === "rejected") {
      failures.push(
        `Supabase: ${
          results[1].reason instanceof Error
            ? results[1].reason.message
            : "Request failed"
        }`,
      );
    }

    if (failures.length > 0) {
      setPendingOrder({
        order,
        sheetAttempted,
        supabaseSubmitted,
      });

      setCheckoutError(
        `Order ${order.orderId} is not complete. ${failures.join(" | ")}. Please retry.`,
      );
      return;
    }

    setPendingOrder(null);
    setSubmittedOrderId(order.orderId);
    clearCart();

    router.push(
      `/checkout/success?orderId=${encodeURIComponent(order.orderId)}`,
    );
  } catch (error) {
    setCheckoutError(
      error instanceof Error
        ? error.message
        : "The order could not be submitted. Please try again.",
    );
  } finally {
    setIsSubmitting(false);
  }
};

=======
  const handleCheckoutSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCheckoutError("");

    setIsSubmitting(true);
    const currentPendingOrder = pendingOrder || {
      sheetSubmitted: false,
      order: {
        orderId: `HB-${Date.now().toString(36).toUpperCase()}`,
        recordType: "order" as const,
        createdAt: new Date().toISOString(),
        customer: shippingInfo,
        paymentMethod: "Cash on Delivery" as const,
        items: checkoutItems.map((item) => ({
          name: item.name,
          variant: item.variant || "",
          quantity: item.quantity,
          unitPrice: item.price,
          lineTotal: item.price * item.quantity,
          imageSrc: item.imageSrc,
        })),
        subtotal: totalPrice,
        shippingFee: SHIPPING_FEE,
        total: totalPrice + SHIPPING_FEE,
      },
    };
    const { order } = currentPendingOrder;

    try {
      const results = await Promise.allSettled([
        currentPendingOrder.sheetSubmitted
          ? Promise.resolve()
          : submitToGoogleSheet(order),
      ]);
      const sheetSubmitted =
        currentPendingOrder.sheetSubmitted ||
        results[0].status === "fulfilled";
      const failures = results.flatMap((result) =>
        result.status === "rejected" && !currentPendingOrder.sheetSubmitted
          ? [
              result.reason instanceof Error
                ? result.reason.message
                : "request failed",
            ]
          : [],
      );
      if (failures.length > 0) {
        setPendingOrder({ order, sheetSubmitted });
        setCheckoutError(
          `Order ${order.orderId} could not be submitted to Google Sheets: ${failures.join(" | ")}. Please retry.`,
        );
        return;
      }

      setPendingOrder(null);
      setSubmittedOrderId(order.orderId);
      clearCart();
      router.push(
        `/checkout/success?orderId=${encodeURIComponent(order.orderId)}`,
      );
    } catch (error) {
      setCheckoutError(
        error instanceof Error
          ? `The order could not be confirmed: ${error.message}`
          : "The order could not be confirmed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };
>>>>>>> d273f069efc9ce8c38650b25ca58c4c4e32db87c

  if (submittedOrderId) {
    return (
      <div className="w-full bg-[#fcf9f6] min-h-screen flex flex-col items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full bg-white border border-stone-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#f5efe9] flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-7 h-7 text-[#312117]" />
          </div>
          <h1 className="text-2xl font-serif text-zinc-900 mb-2">
            Order submitted
          </h1>
          <p className="text-sm text-zinc-500 font-light mb-5">
            Your order request was sent to the configured Google Sheets
            endpoint. The browser cannot verify that the row was written, so
            please confirm it in the sheet. Payment is Cash on Delivery.
          </p>
          <p className="text-xs text-zinc-600 mb-7">
            Order reference: <strong>{submittedOrderId}</strong>
          </p>
          <Link
            href="/shop"
            data-hover-text="#000000"
            className="inline-flex py-3 px-6 bg-[#312117] text-white text-xs font-semibold uppercase tracking-widest rounded-md shadow-md"
          >
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    );
  }

  // 2. Empty Cart State Fallback View UI
  if (items.length === 0) {
    return (
      <div className="w-full bg-[#fcf9f6] min-h-screen flex flex-col items-center justify-center pb-24 px-4">
        <div className="max-w-sm w-full text-center">
          <div className="w-16 h-16 rounded-full bg-[#f5efe9] flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-7 h-7 text-zinc-400" />
          </div>
          <h2 className="text-2xl font-serif text-zinc-900 mb-2">
            Your cart is empty
          </h2>
          <p className="text-sm text-zinc-500 font-light mb-8">
            Add some products before proceeding to checkout.
          </p>
          <Link
            href="/shop"
            data-ripple="true"
            data-hover-bg="#d4a373"
            data-hover-text="#312117"
            className="btn inline-block py-4 px-8 bg-[#312117] text-white text-xs font-semibold uppercase tracking-widest rounded-md shadow-md transition-colors duration-200 text-center cursor-pointer"
          >
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    );
  }

  // 3. Main Form Context Layout holding single nested form submit pipeline tracking components
  return (
    <div className="w-full bg-[#fcf9f6] min-h-screen text-zinc-900 pb-24">
      <CheckoutSteps />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={handleCheckoutSubmit}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-12"
        >
          {/* Form Fields UI wrappers */}
          <div className="lg:col-span-2 space-y-12">
            {checkoutError && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-lg text-xs text-red-700 font-light text-left">
                {checkoutError}
              </div>
            )}
            {storageError && (
              <div
                role="status"
                className="p-4 bg-amber-50 border border-amber-100 rounded-lg text-xs text-amber-800 font-light text-left"
              >
                {storageError}
              </div>
            )}

            <ShippingForm data={shippingInfo} onChange={handleShippingChange} />

            <CashOnDelivery />
          </div>

          {/* Cart Sidebar Order Summary UI containing single button trigger */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 z-30">
              <OrderSummary
                items={checkoutItems}
                subtotal={totalPrice}
                isSubmitting={isSubmitting}
              />
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}
