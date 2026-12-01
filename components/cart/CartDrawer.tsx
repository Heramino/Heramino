"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
  ArrowRight,
  ShieldCheck,
  Check,
  Lock,
} from "lucide-react";
import { useCartStore, useCartSubtotal, useCartItemCount } from "@/lib/cart/store";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping/constants";
import { safeProductImageUrl } from "@/lib/products/productImage";

export default function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const items = useCartStore((state) => state.items);
  const closeCart = useCartStore((state) => state.closeCart);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const subtotal = useCartSubtotal();
  const itemCount = useCartItemCount();
  const pathname = usePathname();

  // Close drawer on route change
  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgressPct = Math.min(100, Math.max(0, (subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <>
      {/* Warm espresso backdrop */}
      <div
        className={`fixed inset-0 bg-[#1A1715]/55 backdrop-blur-xs z-[90] transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Heramino Editorial Cart Drawer */}
      <aside
        className={`heramino-shared-chrome fixed top-0 right-0 h-full w-full max-w-md sm:max-w-lg z-[100] bg-[#FAF7F2] text-[#1A1715] border-l border-[#1A1715]/12 flex flex-col overflow-hidden transition-all duration-400 ease-in-out ${
          isOpen
            ? "translate-x-0 shadow-[-16px_0_48px_rgba(26,23,21,0.18)] pointer-events-auto visible"
            : "translate-x-full shadow-none pointer-events-none invisible"
        }`}
        role="dialog"
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="relative z-10 flex items-center justify-between px-6 py-4.5 border-b border-[#1A1715]/10 bg-[#F4EFE6]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1C1410] text-[#C8A878] flex items-center justify-center shadow-2xs">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-editorial-serif text-xl sm:text-[22px] font-normal text-[#1A1715] leading-tight">
                Your Research Cart
              </h2>
              <span className="text-[11px] font-medium text-[#6E655D]">
                {itemCount} {itemCount === 1 ? "compound" : "compounds"} selected
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5C544D] hover:text-[#1A1715] hover:bg-[#E9E1D5] border border-[#1A1715]/12 transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        {items.length > 0 && (
          <div className="relative z-10 px-6 py-3 bg-[#EFE9DF] border-b border-[#1A1715]/10">
            <div className="flex items-center justify-between text-xs mb-1.5">
              {remainingForFreeShipping > 0 ? (
                <span className="text-[#4A433D] text-[11px] font-medium">
                  Add <strong className="text-[#9A7B56] font-bold">${remainingForFreeShipping.toFixed(2)}</strong> for Free Expedited Shipping
                </span>
              ) : (
                <span className="text-[#3E5850] text-[11px] font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Free Expedited Shipping Unlocked
                </span>
              )}
              <span className="text-[10px] font-bold text-[#6E655D]">
                {Math.round(shippingProgressPct)}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#1A1715]/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#3E5850] rounded-full transition-all duration-500"
                style={{ width: `${shippingProgressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items List */}
        <div className="relative z-10 flex-1 overflow-y-auto px-5 sm:px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-16 h-16 rounded-full bg-[#EFE9DF] border border-[#1A1715]/12 flex items-center justify-center text-[#3E5850] mb-5 shadow-2xs">
                <ShoppingBag className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <h3 className="font-editorial-serif text-2xl font-normal text-[#1A1715] mb-2">
                Your Cart is Empty
              </h3>
              <p className="text-[#6E655D] text-xs sm:text-sm font-normal max-w-xs mb-7 leading-relaxed">
                Explore our laboratory catalogue of HPLC-verified peptide formulations and analytical research supplies.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] bg-[#1C1410] hover:bg-[#3E5850] transition-all shadow-sm active:scale-95"
              >
                <span>Browse Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <div className="mt-10 pt-6 border-t border-[#1A1715]/10 w-full max-w-xs flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] uppercase tracking-[0.12em] text-[#6E655D]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9A7B56]" />
                  HPLC ≥99%
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3E5850]" />
                  Lot COAs
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9A7B56]" />
                  2–8°C Cold-Chain
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-3.5">
              {items.map((line) => (
                <div
                  key={line.lineId}
                  className="flex gap-3.5 bg-white border border-[#1A1715]/10 hover:border-[#1A1715]/20 rounded-xl p-3.5 sm:p-4 shadow-2xs transition-all"
                >
                  {/* Thumbnail */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-lg bg-[#FAF7F2] border border-[#1A1715]/8 flex items-center justify-center overflow-hidden relative">
                    {line.product.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={safeProductImageUrl(line.product.imageUrl)}
                        alt={line.product.name}
                        className="w-full h-full max-h-full max-w-full object-contain p-1.5"
                      />
                    ) : (
                      <ShoppingBag className="w-6 h-6 text-[#9A7B56]/60" />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${line.product.slug}`}
                          onClick={closeCart}
                          className="font-editorial-serif text-sm sm:text-base font-normal text-[#1A1715] hover:text-[#9A7B56] leading-snug line-clamp-1 transition-colors"
                        >
                          {line.product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(line.lineId)}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[#8A827A] hover:text-red-600 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {line.variantTitle && (
                        <div className="mt-1">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#F3EEE6] border border-[#9A7B56]/30 text-[#6E563B] text-[10px] font-semibold uppercase tracking-wider">
                            {line.variantTitle}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Quantity & Price */}
                    <div className="flex items-center justify-between mt-3">
                      {/* Pill Quantity Selector */}
                      <div className="inline-flex items-center border border-[#1A1715]/15 rounded-full overflow-hidden bg-[#FAF7F2] h-7 px-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.lineId, line.quantity - 1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center text-[#4A433D] hover:text-[#1A1715] hover:bg-[#E9E1D5] transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold text-[#1A1715]">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.lineId, line.quantity + 1)}
                          className="w-6 h-6 rounded-full flex items-center justify-center text-[#4A433D] hover:text-[#1A1715] hover:bg-[#E9E1D5] transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Line Price */}
                      <span className="font-editorial-serif text-base sm:text-lg font-normal text-[#1A1715]">
                        ${(line.priceSnapshot * line.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="relative z-10 border-t border-[#1A1715]/10 px-6 py-5 space-y-4 bg-white shadow-[0_-8px_24px_rgba(26,23,21,0.06)]">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E655D]">
                Estimated Subtotal
              </span>
              <span className="font-editorial-serif text-2xl font-normal text-[#1A1715]">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <p className="text-[11px] text-[#6E655D] text-center">
              Taxes &amp; cold-chain shipping calculated at checkout.
            </p>

            {/* Checkout CTA */}
            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full h-12 rounded-full bg-[#3E5850] hover:bg-[#2F453E] text-[#FAF7F2] font-semibold text-xs sm:text-sm uppercase tracking-[0.14em] transition-all shadow-sm flex items-center justify-center gap-2 active:scale-98"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Trust Mini-Notice */}
            <div className="flex items-center justify-center gap-4 text-[10px] text-[#6E655D] pt-1">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#9A7B56]" /> 256-Bit SSL
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#3E5850]" /> RUO Verified
              </span>
              <span>•</span>
              <span>Same-Day US Dispatch</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
