import { CheckCircle2, Truck } from "lucide-react";

export function CashOnDelivery() {
  return (
    <section className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(49,33,23,0.06)] space-y-6 text-left">
      <div className="flex items-center gap-3">
        <span className="w-5 h-5 bg-[#312117] text-white rounded-full flex items-center justify-center font-serif text-xs">
          2
        </span>
        <h2 className="text-lg font-serif tracking-wide text-zinc-900">
          Payment Method
        </h2>
      </div>

      <div
        aria-label="Cash on Delivery selected"
        className="flex items-center justify-between p-4 rounded-xl border border-[#312117] ring-1 ring-[#312117] bg-white shadow-2xs"
      >
        <div className="flex items-center gap-4">
          <CheckCircle2 className="w-4 h-4 text-[#312117]" />
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900">
            <Truck className="w-4 h-4 text-zinc-500 stroke-[1.5]" />
            <span>Cash on Delivery</span>
          </div>
        </div>
        <span className="text-[10px] text-zinc-400 font-light hidden sm:inline">
          Pay when your package arrives at your door
        </span>
      </div>

      <div className="p-5 bg-[#e2f0d9]/40 border border-[#b7d4a0]/60 rounded-xl">
        <p className="text-xs text-zinc-700 font-light leading-relaxed">
          Your order will be delivered to your shipping address and payment
          collected at your doorstep. Please keep the{" "}
          <strong className="font-semibold text-zinc-900">exact amount</strong>{" "}
          ready at the time of delivery.
        </p>
      </div>
    </section>
  );
}
