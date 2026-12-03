"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ShoppingBag } from "lucide-react";

function CustomerOrdersContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isHistoryTab = searchParams.get("type") === "history";

  return (
    <div className="flex-1 w-full space-y-6">
      <div>
        <h2 className="text-xl font-serif text-zinc-900 tracking-wide text-left pb-1">
          {isHistoryTab ? "Order History" : "Orders"}
        </h2>
        <p className="text-xs text-zinc-400 font-light text-left">
          {isHistoryTab
            ? "View all past purchase records and order history placed to date"
            : "Track your active processing, confirmed, and shipped orders"}
        </p>
      </div>

      <div className="text-center py-16 px-4 bg-[#fffdfb] border border-dashed border-zinc-200 rounded-xl max-w-2xl mx-auto flex flex-col items-center justify-center shadow-xs">
        <div className="p-4 bg-[#f5efe9] rounded-full mb-4 text-[#312117]">
          <ShoppingBag className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-lg text-zinc-900 mb-2">
          {isHistoryTab ? "Your Basket is Empty" : "No Active Orders in Progress"}
        </h3>
        <p className="text-sm text-zinc-500 font-light max-w-sm mb-8 leading-relaxed">
          {isHistoryTab
            ? "You haven't placed any orders yet. Explore our collection of dry fruits to start filling your healthy basket!"
            : "Order tracking will be available once order storage is connected."}
        </p>
        <button
          onClick={() => router.push("/shop")}
          data-hover-bg="#d4a373"
          data-hover-text="#000000"
          className="px-6 py-3 bg-[#312117] text-white text-xs font-semibold uppercase tracking-widest rounded-md shadow-md transition-all duration-200 hover:shadow-lg active:scale-98 cursor-pointer flex items-center gap-2"
        >
          <span>Start Shopping</span>
        </button>
      </div>
    </div>
  );
}

export default function CustomerOrdersPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-1 w-full flex flex-col items-center justify-center py-24 space-y-3">
          <p className="text-xs uppercase tracking-widest text-zinc-400 font-medium">
            Loading orders...
          </p>
        </div>
      }
    >
      <CustomerOrdersContent />
    </Suspense>
  );
}
