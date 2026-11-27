"use client";
import {
  GetCart,
  UpdateCart,
  RemoveCartItem,
  ClearCart,
  ApplyCoupon, 
} from "@/actions/cart.action";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaShoppingCart,
  FaArrowRight,
  FaArrowLeft,
  FaMinus,
  FaPlus,
  FaTrash,
  FaTruck,
  FaTag,
  FaLock,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";



type CartProduct = {
  count: number;
  _id: string;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
    category?: { name: string };
    brand?: { name: string };
  };
};

type CartData = {
  _id: string;
  products: CartProduct[];
  totalCartPrice: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartData | null>(null);
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [showCoupon, setShowCoupon] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponMessage, setCouponMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchCart() {
      try {
        const data = await GetCart();

        if (cancelled) return;

        if (data.status === "success") {
          setCart(data.data);
          setNumOfCartItems(data.numOfCartItems || 0);
        } else {
          setCart(null);
          setNumOfCartItems(0);
        }
      } catch (error) {
        if (!cancelled) {
          console.error(error);
          setCart(null);
          setNumOfCartItems(0);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchCart();

    return () => {
      cancelled = true;
    };
  }, []);

  // ========== Update Quantity ==========
  const updateQuantity = async (productId: string, count: number) => {
    if (count < 1) return;

    try {
      setActionLoading(true);

      const data = await UpdateCart(productId, count);

      if (data.status === "success") {
        setCart(data.data);
        setNumOfCartItems(data.numOfCartItems || 0);

        // Update Navbar cart count
        window.dispatchEvent(new Event("cartUpdated"));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setActionLoading(false);
    }
  };

  const removeItem = async (productId: string) => {
    try {
      setActionLoading(true);

      const data = await RemoveCartItem(productId);

      if (data.status === "success") {
        setCart(data.data);
        setNumOfCartItems(data.numOfCartItems || 0);

        // Update Navbar cart count
        window.dispatchEvent(new Event("cartUpdated"));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setActionLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setActionLoading(true);

      const data = await ClearCart();

      if (data.status === "success" || data.message === "success") {
        setCart(null);
        setNumOfCartItems(0);

        // Update Navbar cart count
        window.dispatchEvent(new Event("cartUpdated"));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <main className="flex-1 min-h-screen bg-[#f9fafb] flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
          <p className="text-[#6a7282]">Loading your cart...</p>
        </div>
      </main>
    );
  }

  const products = cart?.products || [];
  const isEmpty = products.length === 0;
  const totalItems = products.reduce((total, item) => total + item.count, 0);

  // ========== Apply Coupon ==========
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponMessage({ type: "error", text: "Please enter a coupon code" });
      return;
    }

    try {
      setCouponLoading(true);
      setCouponMessage(null);

      const data = await ApplyCoupon(couponCode.trim());

      if (data.status === "success") {
        setCart(data.data);
        setNumOfCartItems(data.numOfCartItems || 0);
        setCouponMessage({
          type: "success",
          text: data.message || "Coupon applied successfully!",
        });
        setCouponCode("");
        // لو عايز تخفي الخانة بعد النجاح:
        // setShowCoupon(false);
      } else {
        setCouponMessage({
          type: "error",
          text: data.message || "Invalid coupon code",
        });
      }
    } catch (error) {
      console.error(error);
      setCouponMessage({
        type: "error",
        text: "Something went wrong. Please try again.",
      });
    } finally {
      setCouponLoading(false);
    }
  };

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
              <span className="text-[#101828]">Shopping Cart</span>
            </nav>

            <div className="flex flex-col gap-2">
              <h1 className="flex items-center gap-3 text-3xl font-bold text-[#101828]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-r from-[#16a34a] to-[#15803d] text-white">
                  <FaShoppingCart className="text-2xl" />
                </span>
                Shopping Cart
              </h1>
              <p className="text-base font-medium text-[#6a7282]">
                You have {totalItems} {totalItems === 1 ? "item" : "items"} in
                your cart
              </p>
            </div>
          </div>

          {/* Empty */}
          {isEmpty ? (
            <div className="rounded-2xl border border-[#f3f4f6] bg-white p-12 text-center shadow">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#f0fdf4] text-green-600">
                <FaShoppingCart className="text-3xl" />
              </div>
              <h2 className="text-2xl font-bold text-[#101828]">
                Your Cart is Empty
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#6a7282]">
                Looks like you haven't added any products to your cart yet.
                Explore our fresh grocery selection and start shopping!
              </p>
              <Link
                href="/products"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-[#15803d]"
              >
                Start Shopping
                <FaArrowRight />
              </Link>
            </div>
          ) : (
            /* Products */
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="flex flex-col gap-6 lg:col-span-8">
                <div className="flex flex-col gap-4">
                  {products.map((item) => (
                    <article
                      key={item._id}
                      className="rounded-2xl border border-[#f3f4f6] bg-white p-4 shadow sm:p-5"
                    >
                      <div className="flex gap-4 sm:gap-6">
                        <div className="flex w-24 flex-col items-end sm:w-32">
                          <Link
                            href={`/products/productdetails/${item.product._id}`}
                            className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl border border-[#f3f4f6] p-2 sm:h-32 sm:w-32"
                          >
                            <img
                              src={item.product.imageCover}
                              alt={item.product.title}
                              className="h-full w-full object-contain"
                            />
                          </Link>
                          <span className="mt-3 flex items-center gap-1 rounded-full bg-[#00c950] px-2 py-0.5 text-[10px] font-semibold text-white">
                            <FaCheckCircle className="text-[9px]" />
                            In Stock
                          </span>
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
                          <div>
                            <Link
                              href={`/products/productdetails/${item.product._id}`}
                            >
                              <h2 className="line-clamp-2 text-lg font-semibold text-[#101828] hover:text-green-600">
                                {item.product.title}
                              </h2>
                            </Link>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {item.product.category?.name && (
                                <span className="rounded-full bg-[#f0fdf4] px-2.5 py-1 text-xs font-medium text-[#15803d]">
                                  {item.product.category.name}
                                </span>
                              )}
                              {item.product.brand?.name && (
                                <span className="rounded-full bg-[#f3f4f6] px-2.5 py-1 text-xs font-medium text-[#4b5563]">
                                  {item.product.brand.name}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-bold text-green-600">
                              {item.price.toLocaleString()} EGP
                            </span>
                            <span className="text-xs text-[#99a1af]">
                              per unit
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-1">
                              <button
                                disabled={item.count <= 1 || actionLoading}
                                onClick={() =>
                                  updateQuantity(
                                    item.product._id,
                                    item.count - 1,
                                  )
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#6a7282] hover:text-green-600 disabled:opacity-40"
                              >
                                <FaMinus className="text-[11px]" />
                              </button>
                              <span className="w-12 text-center font-bold">
                                {item.count}
                              </span>
                              <button
                                disabled={actionLoading}
                                onClick={() =>
                                  updateQuantity(
                                    item.product._id,
                                    item.count + 1,
                                  )
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-600 text-white hover:bg-[#15803d] disabled:opacity-40"
                              >
                                <FaPlus className="text-[11px]" />
                              </button>
                            </div>

                            <div className="flex items-center gap-3">
                              <div className="text-right">
                                <p className="text-xs text-[#99a1af]">Total</p>
                                <p className="text-xl font-bold">
                                  {(item.price * item.count).toLocaleString()}{" "}
                                  <span className="text-sm text-[#99a1af]">
                                    EGP
                                  </span>
                                </p>
                              </div>
                              <button
                                disabled={actionLoading}
                                onClick={() => removeItem(item.product._id)}
                                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ffc9c9] bg-[#fef2f2] text-[#fb2c36] hover:bg-[#ffe4e6] disabled:opacity-50"
                              >
                                <FaTrash className="text-[15px]" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-[#e5e7eb] pt-6">
                  <Link
                    href="/products"
                    className="flex items-center gap-2 text-sm font-medium text-green-600 hover:text-[#15803d]"
                  >
                    <FaArrowLeft className="text-[12px]" />
                    Continue Shopping
                  </Link>
                  <button
                    disabled={actionLoading}
                    onClick={clearCart}
                    className="flex items-center gap-2 text-sm font-medium text-[#99a1af] hover:text-[#fb2c36] disabled:opacity-50"
                  >
                    <FaTrash className="text-[12px]" />
                    Clear all items
                  </button>
                </div>
              </div>

              {/* Summary */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24">
                <div className="overflow-hidden rounded-2xl border border-[#f3f4f6] bg-white shadow">
                  <div className="bg-linear-to-r from-[#16a34a] to-[#15803d] px-6 py-4">
                    <h2 className="flex items-center gap-2 text-lg font-bold text-white">
                      <FaShoppingCart />
                      Order Summary
                    </h2>
                    <p className="text-sm text-[#dcfce7]">
                      {totalItems} {totalItems === 1 ? "item" : "items"} in your
                      cart
                    </p>
                  </div>

                  <div className="flex flex-col gap-5 p-6">
                    <div className="flex items-center gap-3 rounded-xl bg-[#f0fdf4] p-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#dcfce7] text-[#00a63e]">
                        <FaTruck />
                      </span>
                      <div>
                        <p className="font-semibold text-[#008236]">
                          Free Shipping!
                        </p>
                        <p className="text-sm text-[#00a63e]">
                          You qualify for free delivery
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex justify-between text-[#4a5565]">
                        <span>Subtotal</span>
                        <span className="font-medium text-[#101828]">
                          {cart?.totalCartPrice.toLocaleString()} EGP
                        </span>
                      </div>
                      <div className="flex justify-between text-[#4a5565]">
                        <span>Shipping</span>
                        <span className="font-medium text-[#00a63e]">FREE</span>
                      </div>
                      <div className="flex justify-between border-t border-[#e5e7eb] pt-3">
                        <span className="font-semibold">Total</span>
                        <span>
                          <span className="text-2xl font-bold">
                            {cart?.totalCartPrice.toLocaleString()}
                          </span>{" "}
                          <span className="text-sm text-[#6a7282]">EGP</span>
                        </span>
                      </div>
                    </div>

                    {/* ========== Coupon Section ========== */}
                    <div className="flex flex-col gap-3">
                      {!showCoupon ? (
                        <button
                          onClick={() => {
                            setShowCoupon(true);
                            setCouponMessage(null);
                          }}
                          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#d1d5dc] py-3 text-sm font-medium text-[#4a5565] transition hover:border-green-600 hover:text-green-600"
                        >
                          <FaTag />
                          Apply Promo Code
                        </button>
                      ) : (
                        <div className="flex flex-col gap-2">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={couponCode}
                              onChange={(e) => setCouponCode(e.target.value)}
                              onKeyDown={(e) =>
                                e.key === "Enter" && handleApplyCoupon()
                              }
                              placeholder="Enter coupon code"
                              className="flex-1 rounded-xl border border-[#e5e7eb] px-4 py-2.5 text-sm outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
                              disabled={couponLoading}
                            />
                            <button
                              onClick={handleApplyCoupon}
                              disabled={couponLoading || !couponCode.trim()}
                              className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#15803d] disabled:opacity-50"
                            >
                              {couponLoading ? "..." : "Apply"}
                            </button>
                          </div>

                          {/* رسالة النجاح أو الخطأ */}
                          {couponMessage && (
                            <p
                              className={`text-sm font-medium ${
                                couponMessage.type === "success"
                                  ? "text-green-600"
                                  : "text-red-500"
                              }`}
                            >
                              {couponMessage.text}
                            </p>
                          )}

                          <button
                            onClick={() => {
                              setShowCoupon(false);
                              setCouponCode("");
                              setCouponMessage(null);
                            }}
                            className="self-start text-xs text-[#6a7282] hover:text-[#101828]"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>

                    <Link
                      href="/checkout"
                      className="flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-[#16a34a] to-[#15803d] px-6 py-4 font-semibold text-white"
                    >
                      <FaLock />
                      Secure Checkout
                    </Link>

                    <div className="flex justify-center gap-4 py-2 text-xs text-[#6a7282]">
                      <span className="flex items-center gap-1.5">
                        <FaShieldAlt className="text-[#00c950]" />
                        Secure Payment
                      </span>
                      <span className="h-4 w-px bg-[#e5e7eb]" />
                      <span className="flex items-center gap-1.5">
                        <FaTruck className="text-[#2b7fff]" />
                        Fast Delivery
                      </span>
                    </div>

                    <Link
                      href="/products"
                      className="flex items-center justify-center gap-2 py-2 text-sm font-medium text-green-600 hover:text-[#15803d]"
                    >
                      <FaArrowLeft className="text-[12px]" />
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
