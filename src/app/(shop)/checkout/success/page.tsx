import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag, Truck } from "lucide-react";

interface OrderSuccessPageProps {
  searchParams: Promise<{ orderId?: string | string[] }>;
}

export default async function OrderSuccessPage({
  searchParams,
}: OrderSuccessPageProps) {
  const search = await searchParams;
  const orderId =
    typeof search.orderId === "string" && /^HB-[A-Z0-9]+$/.test(search.orderId)
      ? search.orderId
      : "";

  if (!orderId) {
    return (
      <div className="w-full bg-[#fcf9f6] min-h-[85vh] flex items-center justify-center py-16 px-4">
        <div className="max-w-xl w-full text-center space-y-6">
          <h1 className="text-3xl sm:text-4xl font-serif tracking-tight text-zinc-900">
            No Order Confirmation Found
          </h1>
          <p className="text-zinc-500 text-sm font-light">
            Place your order through checkout to see its confirmation here.
          </p>
          <Link
            href="/cart"
            className="inline-flex py-4 px-8 bg-[#312117] text-white text-xs font-semibold uppercase tracking-widest rounded-md shadow-md"
          >
            Return to Cart
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#fcf9f6] min-h-[85vh] flex items-center justify-center py-16 px-4">
      <div className="max-w-xl w-full text-center space-y-8">
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center shadow-sm border border-emerald-100/50">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xs">
              <Check className="w-6 h-6 text-emerald-600 stroke-[2.5]" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-serif tracking-tight text-zinc-900">
            Order Submitted
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm font-light max-w-sm mx-auto leading-relaxed text-balance">
            Your order request was sent to the configured Google Sheets
            endpoint. Please confirm the row in the sheet; payment is Cash on
            Delivery.
          </p>
        </div>

        <div className="bg-[#f5efe9]/50 border border-zinc-200/40 rounded-xl grid grid-cols-2 p-5 text-left divide-x divide-zinc-200 shadow-3xs">
          <div className="space-y-1 pl-2">
            <span className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase block">
              Order Number
            </span>
            <span className="text-sm font-mono text-zinc-800 font-medium">
              {orderId}
            </span>
          </div>
          <div className="space-y-1 pl-6">
            <span className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase block">
              Payment Method
            </span>
            <span className="text-xs sm:text-sm text-zinc-700 font-light">
              Cash on Delivery
            </span>
          </div>
        </div>

        <div className="relative aspect-[21/9] w-full rounded-xl overflow-hidden border border-zinc-200/40 shadow-sm group">
          <Image
            src="/order-card-pic.png"
            alt="Dry fruits from Healthy Basket"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover transition-transform duration-700 group-hover:scale-102 filter brightness-[0.70] contrast-[0.95]"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-white text-[10px] font-bold tracking-[0.35em] uppercase text-center opacity-90 scale-95 sm:scale-100 select-none">
              Purity in Every Ritual
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            href="/account/orders"
            className="flex-1 py-4 bg-[#312117] hover:bg-[#432f22] text-white text-xs font-semibold uppercase tracking-widest rounded-md shadow-md transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            <Truck className="w-3.5 h-3.5 text-zinc-300 transition-transform group-hover:translate-x-0.5" />
            <span>View Orders</span>
          </Link>
          <Link
            href="/shop"
            data-ripple="true"
            data-hover-bg="#d4a373"
            data-hover-text="#000000"
            className="btn flex-1 py-4 bg-[#312117] text-white text-xs font-semibold uppercase tracking-widest rounded-md shadow-md transition-colors duration-200 flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        <p className="text-[11px] font-light text-zinc-400 pt-2 border-t border-dashed border-zinc-200">
          Your customer details remain saved in this browser for your next order.
        </p>
      </div>
    </div>
  );
}
