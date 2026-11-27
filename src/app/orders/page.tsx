"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaBox,
  FaRedo,
  FaArrowRight,
  FaClock,
  FaHashtag,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaPhone,
  FaMoneyBillWave,
  FaCreditCard,
  FaChevronDown,
  FaChevronUp,
  FaReceipt,
} from "react-icons/fa";
import { GetUserOrders } from "@/actions/cart.action";

type OrderProduct = {
  count: number;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
  };
};

type Order = {
  _id: string;
  id: number; // رقم الأوردر الظاهر
  cartItems: OrderProduct[];
  totalOrderPrice: number;
  paymentMethodType: "cash" | "card";
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  shippingAddress: {
    details: string;
    phone: string;
    city: string;
  };
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await GetUserOrders();
      console.log("Data from action:", data); // ← شوف ده في الـ browser console

      if (Array.isArray(data)) {
        const sorted = [...data].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        setOrders(sorted);
      } else if (data?.data && Array.isArray(data.data)) {
        const sorted = [...data.data].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        setOrders(sorted);
      } else {
        setOrders([]);
        setError(data?.message || "No orders found or invalid response");
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Failed to load orders");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getStatus = (order: Order) => {
    if (order.isDelivered)
      return { text: "Delivered", color: "bg-green-100 text-green-700" };
    if (order.isPaid)
      return { text: "Paid", color: "bg-blue-100 text-blue-700" };
    return { text: "Processing", color: "bg-[#fef3c6] text-[#e17100]" };
  };

  if (loading) {
    return (
      <main className="flex-1 min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
          <p className="text-[#6a7282]">Loading your orders...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1">
      <div className="min-h-screen bg-white py-8">
        <div className="mx-auto w-full max-w-[1536px] px-4">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-sm font-medium text-[#6a7282]"
          >
            <Link className="transition-colors hover:text-[#16a34a]" href="/">
              Home
            </Link>
            <span className="text-[#d1d5dc]">/</span>
            <span className="font-semibold text-[#101828]">My Orders</span>
          </nav>

          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-[#22c55e] to-[#16a34a] shadow-[0px_4px_6px_-4px_rgba(34,197,94,0.25),0px_10px_15px_-3px_rgba(34,197,94,0.25)]">
                <FaBox className="h-7 w-7 text-white" />
              </div>
              <div className="flex flex-col">
                <h1 className="text-2xl font-bold tracking-tight text-[#101828] sm:text-3xl">
                  My Orders
                </h1>
                <p className="text-sm font-medium text-[#6a7282]">
                  Track and manage your {orders.length}{" "}
                  {orders.length === 1 ? "order" : "orders"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={fetchOrders}
                className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
                title="Refresh Orders"
              >
                <FaRedo className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-2 text-sm font-semibold text-[#16a34a] transition-colors hover:bg-[#f0fdf4]"
              >
                <span>Continue Shopping</span>
                <FaArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Empty State */}
          {!loading && orders.length === 0 && !error && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
                <FaBox className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-[#101828]">
                No orders yet
              </h3>
              <p className="mb-6 text-[#6a7282]">
                When you place an order, it will appear here.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-[#15803d]"
              >
                Start Shopping
                <FaArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}

          {/* Orders List */}
          <div className="space-y-4">
            {orders.map((order) => {
              const isExpanded = expandedId === order._id;
              const status = getStatus(order);
              const totalItems = order.cartItems.reduce(
                (sum, item) => sum + item.count,
                0,
              );
              const firstImage = order.cartItems[0]?.product?.imageCover || "";

              return (
                <div
                  key={order._id}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all ${
                    isExpanded
                      ? "border-[#bbf7d0] shadow-[0px_4px_6px_-4px_rgba(220,252,231,0.5),0px_10px_15px_-3px_rgba(220,252,231,0.5)]"
                      : "border-[#e5e7eb] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1)] hover:border-gray-300"
                  }`}
                >
                  {/* Summary Row */}
                  <div className="flex flex-col gap-5 p-6 lg:flex-row lg:items-center">
                    {/* Image */}
                    <div className="relative shrink-0">
                      <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-[#f3f4f6] bg-linear-to-br from-[#f9fafb] to-white p-2.5">
                        {firstImage ? (
                          <img
                            alt="Order"
                            className="h-full w-full object-contain"
                            src={firstImage}
                          />
                        ) : (
                          <FaBox className="h-10 w-10 text-gray-300" />
                        )}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex flex-1 flex-col justify-between gap-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${status.color}`}
                          >
                            <FaClock className="h-3.5 w-3.5" />
                            <span>{status.text}</span>
                          </span>

                          <div className="flex items-center gap-1 text-lg font-bold text-[#101828]">
                            <FaHashtag className="h-4 w-4 text-gray-400" />
                            <span>{order.id}</span>
                          </div>
                        </div>

                        {/* Payment Icon */}
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3f4f6]"
                          title={
                            order.paymentMethodType === "cash"
                              ? "Cash on Delivery"
                              : "Online Payment"
                          }
                        >
                          {order.paymentMethodType === "cash" ? (
                            <FaMoneyBillWave className="h-5 w-5 text-gray-600" />
                          ) : (
                            <FaCreditCard className="h-5 w-5 text-gray-600" />
                          )}
                        </div>
                      </div>

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#6a7282]">
                        <span className="flex items-center gap-1.5">
                          <FaCalendarAlt className="h-3.5 w-3.5 text-gray-400" />
                          <span>{formatDate(order.createdAt)}</span>
                        </span>
                        <span className="h-1 w-1 rounded-full bg-[#d1d5dc]" />
                        <span className="flex items-center gap-1.5">
                          <FaBox className="h-3.5 w-3.5 text-gray-400" />
                          <span>
                            {totalItems} {totalItems === 1 ? "item" : "items"}
                          </span>
                        </span>
                        <span className="h-1 w-1 rounded-full bg-[#d1d5dc]" />
                        <span className="flex items-center gap-1.5">
                          <FaMapMarkerAlt className="h-3.5 w-3.5 text-gray-400" />
                          <span>{order.shippingAddress?.city || "—"}</span>
                        </span>
                      </div>

                      {/* Price + Toggle */}
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-bold text-[#101828]">
                            {order.totalOrderPrice.toLocaleString()}
                          </span>
                          <span className="text-sm font-medium text-[#99a1af]">
                            EGP
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleExpand(order._id)}
                          className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                            isExpanded
                              ? "bg-[#16a34a] text-white shadow-[0px_4px_6px_-4px_rgba(22,163,74,0.25),0px_10px_15px_-3px_rgba(22,163,74,0.25)] hover:bg-[#15803d]"
                              : "bg-[#f3f4f6] text-[#364153] hover:bg-gray-200"
                          }`}
                        >
                          <span>{isExpanded ? "Hide" : "Details"}</span>
                          {isExpanded ? (
                            <FaChevronUp className="h-4 w-4" />
                          ) : (
                            <FaChevronDown className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {isExpanded && (
                    <div className="border-t border-[#f3f4f6] bg-[#f9fafb]/50">
                      {/* Order Items */}
                      <div className="p-6">
                        <div className="mb-4 flex items-center gap-2">
                          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#dcfce7] text-[#16a34a]">
                            <FaBox className="h-3.5 w-3.5" />
                          </div>
                          <h4 className="text-sm font-semibold text-[#101828]">
                            Order Items
                          </h4>
                        </div>

                        <div className="space-y-3">
                          {order.cartItems.map((item, idx) => (
                            <div
                              key={item.product._id + idx}
                              className="flex items-center gap-4 rounded-xl border border-[#f3f4f6] bg-white p-4 shadow-2xs"
                            >
                              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#f9fafb] p-2">
                                <img
                                  alt={item.product.title}
                                  className="h-full w-full object-contain"
                                  src={item.product.imageCover}
                                />
                              </div>
                              <div className="flex flex-1 flex-col justify-center">
                                <Link
                                  href={`/products/${item.product._id}`}
                                  className="line-clamp-1 text-sm font-medium text-[#101828] transition-colors hover:text-[#16a34a]"
                                >
                                  {item.product.title}
                                </Link>
                                <p className="mt-1 text-sm text-[#6a7282]">
                                  <span className="font-semibold text-[#364153]">
                                    {item.count}
                                  </span>{" "}
                                  × {item.price.toLocaleString()} EGP
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-lg font-bold text-[#101828]">
                                  {(item.price * item.count).toLocaleString()}
                                </p>
                                <p className="text-xs font-medium text-[#99a1af]">
                                  EGP
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Address + Summary */}
                      <div className="grid grid-cols-1 gap-4 px-6 pb-6 md:grid-cols-2">
                        {/* Delivery Address */}
                        <div className="flex flex-col gap-3 rounded-xl border border-[#f3f4f6] bg-white p-4">
                          <div className="flex items-center gap-2">
                            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#dcfce7] text-[#16a34a]">
                              <FaMapMarkerAlt className="h-3.5 w-3.5" />
                            </div>
                            <h4 className="text-sm font-semibold text-[#101828]">
                              Delivery Address
                            </h4>
                          </div>
                          <div className="flex flex-col gap-1.5 pt-1">
                            <p className="text-base font-medium text-[#101828]">
                              {order.shippingAddress?.city || "—"}
                            </p>
                            <p className="text-sm text-[#4a5565]">
                              {order.shippingAddress?.details || "—"}
                            </p>
                            <p className="flex items-center gap-2 pt-1 text-sm text-[#4a5565]">
                              <FaPhone className="h-3.5 w-3.5 text-gray-400" />
                              <span>{order.shippingAddress?.phone || "—"}</span>
                            </p>
                          </div>
                        </div>

                        {/* Order Summary */}
                        <div className="flex flex-col gap-3 rounded-xl border border-[#fee685] bg-[#fef3c6]/40 p-4">
                          <div className="flex items-center gap-2">
                            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#fe9a00] text-white">
                              <FaReceipt className="h-3.5 w-3.5" />
                            </div>
                            <h4 className="text-sm font-semibold text-[#101828]">
                              Order Summary
                            </h4>
                          </div>
                          <div className="flex flex-col gap-2 pt-1 text-sm">
                            <div className="flex items-center justify-between text-[#4a5565]">
                              <span>Subtotal</span>
                              <span className="font-medium text-[#101828]">
                                {order.totalOrderPrice.toLocaleString()} EGP
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-[#4a5565]">
                              <span>Shipping</span>
                              <span className="font-medium text-[#101828]">
                                Included
                              </span>
                            </div>
                            <hr className="my-1 border-t border-gray-300/50" />
                            <div className="flex items-center justify-between pt-1">
                              <span className="text-sm font-semibold text-[#101828]">
                                Total
                              </span>
                              <span className="text-lg font-bold text-[#101828]">
                                {order.totalOrderPrice.toLocaleString()} EGP
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
