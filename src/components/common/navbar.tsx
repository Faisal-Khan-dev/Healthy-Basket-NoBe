"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";
import { Menu, X, ChevronRight, User, ShoppingBag } from "lucide-react";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Product", href: "/shop" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Terms & Policy", href: "/terms-and-policies" },
];

function UserIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 21a8 8 0 10-16 0"
      />
      <circle cx="12" cy="8" r="3.25" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 4h2l2.2 10.5A2 2 0 009.15 16h7.7a2 2 0 001.95-1.55L20 8H6.2"
      />
      <circle cx="10" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname() || "/";
  const { totalItems, cartIconRef, lastAdded } = useCart();
  const [pulse, setPulse] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Trigger pulse animation whenever a new item is added
  useEffect(() => {
    if (lastAdded !== null) {
      setPulse(true);
      const t = setTimeout(() => setPulse(false), 600);
      return () => clearTimeout(t);
    }
  }, [lastAdded]);

  // Auto-close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="border-b border-black/10 bg-white relative z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-serif text-3xl font-black uppercase tracking-tight [word-spacing:10px] text-black sm:text-4xl"
        >
          Healthy Basket
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-10 md:flex group/nav"
        >
          {navigationItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                data-no-ripple="true"
                className={`py-1 text-[15px] font-medium transition-colors group/item ${
                  isActive
                    ? "text-black font-semibold"
                    : "text-black/70 hover:text-black"
                }`}
              >
                <span className="relative inline-block">
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-[2px] bg-black transition-all duration-300 ease-out ${
                      isActive
                        ? "w-full group-hover/nav:w-0 group-hover/item:!w-full"
                        : "w-0 group-hover/item:w-full"
                    }`}
                  />
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Side Action Items */}
        <div className="flex items-center gap-3 text-black">
          {/* Account Profile Button */}
          {/* <div className="relative group/account">
            <Link
              href="/account/orders"
              data-no-ripple="true"
              aria-label="My orders"
              className="p-2.5 rounded-full hover:bg-zinc-100 transition-all duration-200 cursor-pointer flex items-center justify-center text-zinc-800 hover:text-black"
            >
              <UserIcon />
            </Link> */}
            {/* Desktop Tooltip */}
            {/* <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 bg-[#1a120c]/90 backdrop-blur-md text-white text-[11px] font-medium rounded-lg shadow-xl border border-amber-900/30 whitespace-nowrap opacity-0 -translate-y-1 group-hover/account:opacity-100 group-hover/account:translate-y-0 transition-all duration-200 pointer-events-none z-50 flex flex-col items-center">
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#1a120c]/90 rotate-45 border-l border-t border-amber-900/30" />
              <span>My Orders</span>
            </div>
          </div> */}

          {/* Cart Icon Button */}
          <div className="relative group/cart">
            <Link href="/cart" aria-label={`Cart (${totalItems} items)`} data-no-ripple="true">
              <div
                ref={cartIconRef}
                className="relative p-2.5 rounded-full hover:bg-zinc-100 transition-all duration-200 cursor-pointer flex items-center justify-center text-zinc-800 hover:text-black"
              >
                <CartIcon />
                {totalItems > 0 && (
                  <span
                    key={totalItems}
                    className={`
                      absolute top-0.5 right-0.5 sm:top-1 sm:right-1
                      min-w-[18px] h-[18px] px-1
                      flex items-center justify-center
                      rounded-full
                      bg-[#312117] text-white
                      text-[10px] font-bold leading-none
                      select-none
                      ${pulse ? "animate-cart-pop" : ""}
                    `}
                    style={{
                      animation: pulse
                        ? "cartPop 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both"
                        : undefined,
                    }}
                  >
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </div>
            </Link>
            {/* Desktop Tooltip */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 bg-[#1a120c]/90 backdrop-blur-md text-white text-[11px] font-medium rounded-lg shadow-xl border border-amber-900/30 whitespace-nowrap opacity-0 -translate-y-1 group-hover/cart:opacity-100 group-hover/cart:translate-y-0 transition-all duration-200 pointer-events-none z-50 flex flex-col items-center">
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#1a120c]/90 rotate-45 border-l border-t border-amber-900/30" />
              <span>Shopping Cart {totalItems > 0 ? `(${totalItems})` : "(Empty)"}</span>
            </div>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            data-no-ripple="true"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="md:hidden p-2 rounded-lg text-zinc-800 hover:text-black hover:bg-zinc-100 transition-colors ml-1 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
          />

          {/* Slide-out Drawer Box */}
          <div className="relative ml-auto w-[85%] max-w-sm bg-[#fcf9f6] h-full shadow-2xl flex flex-col justify-between p-6 z-10 animate-in slide-in-from-right duration-300 overflow-y-auto">
            <div>
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between pb-6 border-b border-stone-200">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-xl font-black uppercase tracking-tight text-[#312117]"
                >
                  Healthy Basket
                </Link>
                <button
                  type="button"
                  data-no-ripple="true"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-full text-stone-500 hover:text-stone-900 hover:bg-stone-200/60 transition-colors cursor-pointer"
                  aria-label="Close navigation drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="py-6 flex flex-col space-y-1">
                {navigationItems.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-3.5 px-4 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? "bg-[#312117] text-white shadow-sm"
                          : "text-stone-800 hover:bg-stone-200/50"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight
                        className={`w-4 h-4 ${
                          isActive ? "text-amber-200" : "text-stone-400"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Drawer Actions */}
            <div className="pt-6 border-t border-stone-200 space-y-3">
              <Link
                href="/account/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 px-4 rounded-xl border border-stone-300 bg-white text-[#312117] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>My Orders</span>
              </Link>

              <Link
                href="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 px-4 rounded-xl bg-[#312117] text-white text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md text-center cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>View Cart ({totalItems})</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Keyframes injected inline for the pop animation */}
      <style>{`
        @keyframes cartPop {
          0%   { transform: scale(1); }
          30%  { transform: scale(1.5); }
          55%  { transform: scale(0.85); }
          75%  { transform: scale(1.15); }
          100% { transform: scale(1); }
        }
      `}</style>
    </header>
  );
}
