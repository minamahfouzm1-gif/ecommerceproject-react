"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  FaHeart,
  FaRegHeart,
  FaArrowRight,
  FaTrashAlt,
  FaShoppingCart,
} from "react-icons/fa";
import { useWishlist } from "@/context/WishlistContext";
import { AddToCart } from "@/actions/cart.action";
import toast from "react-hot-toast";
import { useState } from "react";

export default function WishPage() {
  const {
    wishlistItems,
    wishlistCount,
    toggleWishlist,
    refreshWishlist,
    loading,
  } = useWishlist();

  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    refreshWishlist();
  }, [refreshWishlist]);

  const handleRemove = async (productId: string) => {
    await toggleWishlist(productId);
  };

  const handleAddToCart = async (productId: string) => {
    try {
      setActionLoading(productId);
      const res = await AddToCart(productId, 1);
      if (res.status === "success") {
        toast.success(res.message || "Added to cart");
        window.dispatchEvent(new Event("cartUpdated"));
      } else {
        toast.error(res.message || "Failed to add to cart");
      }
    } catch {
      toast.error("Please sign in first or try again");
    } finally {
      setActionLoading(null);
    }
  };

  if (loading && wishlistItems.length === 0) {
    return (
      <main className="flex min-h-screen flex-1 items-center justify-center bg-[#f9fafb]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
          <p className="text-[#6a7282]">Loading your Wishlist...</p>
        </div>
      </main>
    );
  }

  const isEmpty = wishlistItems.length === 0;

  return (
    <main className="flex-1">
      <div className="min-h-screen bg-[#f9fafb] pt-8 pb-20">
        <div className="mx-auto w-full max-w-384 px-4">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4">
            <nav className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#6a7282]">
              <Link className="transition-colors hover:text-green-600" href="/">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#101828]">Wishlist</span>
            </nav>

            <div className="flex flex-col gap-2">
              <h1 className="flex items-center gap-3 text-2xl font-bold text-[#101828]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100">
                  <FaHeart className="text-2xl text-red-500" />
                </span>
                My Wishlist
              </h1>
              <p className="text-base font-medium text-[#6a7282]">
                {wishlistCount} {wishlistCount === 1 ? "item" : "items"} saved
              </p>
            </div>
          </div>

          {isEmpty ? (
            <div className="rounded-2xl border border-[#f3f4f6] bg-white p-12 text-center shadow">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#fdf0f0] text-red-400">
                <FaRegHeart className="text-3xl" />
              </div>
              <h2 className="text-2xl font-bold text-[#101828]">
                Your Wishlist is Empty
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#6a7282]">
                Explore our products and tap the heart icon on any item you love
                to save it for later.
              </p>
              <Link
                href="/products"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-[#15803d]"
              >
                Explore Products
                <FaArrowRight />
              </Link>
            </div>
          ) : (
            <section className="mx-auto w-full max-w-384">
              <div className="overflow-hidden rounded-2xl border border-[#f3f4f6] bg-white">
                <div className="hidden grid-cols-12 gap-4 border-b border-[#f3f4f6] bg-[#f9fafb] px-6 py-4 lg:grid">
                  <div className="col-span-6 text-sm font-medium text-[#6a7282]">
                    Product
                  </div>
                  <div className="col-span-2 text-center text-sm font-medium text-[#6a7282]">
                    Price
                  </div>
                  <div className="col-span-2 text-center text-sm font-medium text-[#6a7282]">
                    Status
                  </div>
                  <div className="col-span-2 text-center text-sm font-medium text-[#6a7282]">
                    Actions
                  </div>
                </div>

                <div className="divide-y divide-[#f3f4f6]">
                  {wishlistItems.map((product) => {
                    const productId = product.id || product._id;
                    const hasDiscount =
                      product.priceAfterDiscount > 0 &&
                      product.priceAfterDiscount < product.price;
                    const finalPrice = hasDiscount
                      ? product.priceAfterDiscount
                      : product.price;
                    const inStock = (product.quantity ?? 0) > 0;

                    return (
                      <div
                        key={productId}
                        className="grid grid-cols-1 items-center gap-4 px-4 py-5 sm:px-6 lg:grid-cols-12"
                      >
                        {/* Product info */}
                        <div className="flex items-center gap-4 lg:col-span-6">
                          <Link
                            href={`/products/productdetails/${productId}`}
                            className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#e5e7eb] bg-white"
                          >
                            <img
                              src={product.imageCover}
                              alt={product.title}
                              className="h-full w-full object-contain"
                            />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <Link
                              href={`/products/productdetails/${productId}`}
                              className="line-clamp-2 text-sm font-semibold text-[#101828] hover:text-green-600"
                            >
                              {product.title}
                            </Link>
                            {product.brand?.name && (
                              <p className="mt-1 text-xs text-[#6a7282]">
                                {product.brand.name}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Price */}
                        <div className="flex items-center justify-between lg:col-span-2 lg:justify-center">
                          <span className="text-sm font-medium text-[#6a7282] lg:hidden">
                            Price
                          </span>
                          <div className="text-right lg:text-center">
                            <span className="text-base font-bold text-[#101828]">
                              {finalPrice} EGP
                            </span>
                            {hasDiscount && (
                              <span className="ml-2 text-xs text-[#9ca3af] line-through">
                                {product.price} EGP
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Status */}
                        <div className="flex items-center justify-between lg:col-span-2 lg:justify-center">
                          <span className="text-sm font-medium text-[#6a7282] lg:hidden">
                            Status
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              inStock
                                ? "bg-green-50 text-green-700"
                                : "bg-red-50 text-red-600"
                            }`}
                          >
                            {inStock ? "In Stock" : "Out of Stock"}
                          </span>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-end gap-2 lg:col-span-2 lg:justify-center">
                          <button
                            type="button"
                            disabled={actionLoading === productId || !inStock}
                            onClick={() => handleAddToCart(productId)}
                            className="flex h-10 items-center gap-2 rounded-lg bg-green-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-[#15803d] disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            <FaShoppingCart />
                            {actionLoading === productId
                              ? "Adding..."
                              : "Add to Cart"}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemove(productId)}
                            aria-label="Remove from wishlist"
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e5e7eb] text-[#6a7282] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                          >
                            <FaTrashAlt />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
