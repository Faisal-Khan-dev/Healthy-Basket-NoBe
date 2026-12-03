// components/NewsletterBanner.tsx
"use client";

// Explicitly importing FormEvent fixes the deprecation/linting warning
import { type FormEvent, useState } from "react";

export default function NewsletterBanner() {
  const [email, setEmail] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "error">("idle");

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    setStatus("error");
  };

  return (
    <section className="w-full bg-[#f3ece7] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Core Card Outer Layer */}
        <div className="w-full bg-[#36251c] text-white rounded-xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 sm:gap-12 shadow-xl border border-[#2b1d16]">
          {/* Left Text Segment */}
          <div className="max-w-xl">
            <h3 className="text-3xl sm:text-4xl font-serif text-zinc-100 mb-4 tracking-wide">
              Join Our Community
            </h3>
            <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
              Receive exclusive access to new harvests, heritage recipes, and
              seasonal sourcing stories.
            </p>
          </div>

          {/* Right Input Form Segment */}
          <div className="w-full lg:max-w-xl">
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-stretch gap-3 w-full"
            >
              <div className="relative flex-grow">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full px-5 py-3.5 bg-white/10 text-zinc-100 placeholder-zinc-500 rounded-md text-sm border border-white/10 focus:border-white/30 focus:outline-none focus:ring-1 focus:ring-white/30 transition-all duration-300 disabled:opacity-50"
                />
              </div>
              <button
                type="submit"
                data-hover-bg="#d4a373"
                data-hover-text="#000000"
                className="px-8 py-3.5 bg-white text-[#36251c] text-xs font-semibold uppercase tracking-widest rounded-md transition-colors duration-300 shadow-md whitespace-nowrap disabled:opacity-70 cursor-pointer"
              >
                <span>
                  SUBSCRIBE
                </span>
              </button>
            </form>

            {status === "error" && (
              <p className="text-xs text-rose-400 mt-3 font-medium tracking-wide">
                Newsletter sign-up is not connected yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
