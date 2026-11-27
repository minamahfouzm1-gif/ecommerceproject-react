"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaBuilding,
  FaCreditCard,
  FaMoneyBillWave,
  FaCheckCircle,
  FaShieldAlt,
  FaArrowRight,
  FaTag,
} from "react-icons/fa";
import {
  GetCart,
  ApplyCoupon,
  CreateCashOrder,
  CreateCheckoutSession,
} from "@/actions/cart.action";
import { useRouter } from "next/navigation";

type CartProduct = {
  count: number;
  _id: string;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
  };
};

type CartData = {
  _id: string;
  products: CartProduct[];
  totalCartPrice: number;
};

type FormData = {
  city: string;
  phone: string;
  details: string;
  postalCode: string;
};

type FormErrors = {
  city?: string;
  phone?: string;
  details?: string;
  postalCode?: string;
};

export default function CheckoutPage() {
    const router = useRouter();
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
  const [cart, setCart] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "online">("cash");
  const [formData, setFormData] = useState<FormData>({
    city: "",
    phone: "",
    details: "",
    postalCode: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [couponCode, setCouponCode] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);
  const [couponMessage, setCouponMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // ========== Get Cart ==========
  useEffect(() => {
    async function fetchCart() {
      try {
        const data = await GetCart();
        if (data.status === "success") {
          setCart(data.data);
        } else {
          setCart(null);
        }
      } catch (error) {
        console.error(error);
        setCart(null);
      } finally {
        setLoading(false);
      }
    }
    fetchCart();
  }, []);

  // ========== Validation ==========
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    // City
    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    } else if (formData.city.trim().length < 2) {
      newErrors.city = "City name is too short";
    } else if (!/^[a-zA-Z\u0600-\u06FF\s]+$/.test(formData.city.trim())) {
      newErrors.city = "City should contain letters only";
    }

    // Phone (Egyptian format)
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^01[0125][0-9]{8}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid Egyptian phone (01xxxxxxxxx)";
    }

    // Details
    if (!formData.details.trim()) {
      newErrors.details = "Address details are required";
    } else if (formData.details.trim().length < 10) {
      newErrors.details = "Please enter a more detailed address";
    }

    // Postal Code (optional)
    if (
      formData.postalCode.trim() &&
      !/^[0-9]{5}$/.test(formData.postalCode.trim())
    ) {
      newErrors.postalCode = "Postal code must be 5 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ========== Handle Input Change ==========
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    // Clear error while typing
    if (errors[id as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [id]: undefined }));
    }
  };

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
        setCouponMessage({
          type: "success",
          text: data.message || "Coupon applied successfully!",
        });
        setCouponCode("");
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
        text: "Something went wrong. Try again.",
      });
    } finally {
      setCouponLoading(false);
    }
  };

  // ========== Submit ==========
 const handleSubmit = async (e: React.FormEvent) => {
   e.preventDefault();
   setSubmitError(null);

   if (!validate()) return;
   if (!cart?._id) {
     setSubmitError("Cart not found. Please try again.");
     return;
   }

   const shippingAddress = {
     details: formData.details.trim(),
     phone: formData.phone.trim(),
     city: formData.city.trim(),
     postalCode: formData.postalCode.trim() || undefined,
   };

   try {
     setSubmitting(true);

     if (paymentMethod === "cash") {
       // ========== Cash Order ==========
       const data = await CreateCashOrder(cart._id, shippingAddress);

       if (data.status === "success") {
         // حدّث عداد الكارت في الـ Navbar
         window.dispatchEvent(new Event("cartUpdated"));
         router.push("/orders"); // غيّر المسار لو مختلف
       } else {
         setSubmitError(data.message || "Failed to place cash order");
       }
     } else {
       // ========== Online Order ==========
       const data = await CreateCheckoutSession(cart._id, shippingAddress);

       if (data.status === "success" && data.session?.url) {
         // يروح على صفحة الدفع بتاعة Stripe
         window.location.href = data.session.url;
       } else {
         setSubmitError(data.message || "Failed to create payment session");
       }
     }
   } catch (error) {
     console.error(error);
     setSubmitError("Something went wrong. Please try again.");
   } finally {
     setSubmitting(false);
   }
 };

  // ========== Loading ==========
  if (loading) {
    return (
      <main className="flex-1 min-h-screen bg-[#f9fafb] flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
          <p className="text-[#6a7282]">Loading checkout...</p>
        </div>
      </main>
    );
  }

  const products = cart?.products || [];
  const totalItems = products.reduce((sum, item) => sum + item.count, 0);
  const subtotal = cart?.totalCartPrice || 0;
  const shipping = 0; // Free shipping زي ما كان في الكارت
  const total = subtotal + shipping;

  return (
    <main className="flex-1">
      <div className="min-h-screen bg-[#f9fafb] py-8">
        <div className="mx-auto w-full max-w-384 px-4">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-sm font-medium text-[#6a7282]"
          >
            <Link className="transition-colors hover:text-green-600" href="/">
              Home
            </Link>
            <span>/</span>
            <Link
              className="transition-colors hover:text-green-600"
              href="/cart"
            >
              Cart
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#101828]">Checkout</span>
          </nav>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_420px]">
              {/* ========== Left Side ========== */}
              <div className="flex flex-col gap-6">
                {/* Shipping Details */}
                <section className="rounded-2xl border border-[#f3f4f6] bg-white p-6 shadow-xs">
                  <div className="mb-5 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-green-600">
                      <FaBuilding className="h-4 w-4" />
                    </span>
                    <h2 className="text-lg font-bold text-[#101828]">
                      Shipping Details
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* City */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="city"
                        className="text-xs font-semibold text-[#364153]"
                      >
                        City / Governorate *
                      </label>
                      <div className="relative">
                        <FaMapMarkerAlt className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                          id="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="e.g. Cairo, Giza, Alexandria"
                          className={`h-11 w-full rounded-xl border bg-white pr-4 pl-9 text-sm font-medium text-[#101828] outline-none transition-colors ${
                            errors.city
                              ? "border-red-500 focus:border-red-500"
                              : "border-[#e5e7eb] focus:border-[#16a34a]"
                          }`}
                          type="text"
                        />
                      </div>
                      {errors.city && (
                        <p className="text-xs text-red-500">{errors.city}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="phone"
                        className="text-xs font-semibold text-[#364153]"
                      >
                        Phone Number *
                      </label>
                      <div className="relative">
                        <FaPhone className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                          id="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="01012345678"
                          className={`h-11 w-full rounded-xl border bg-white pr-4 pl-9 text-sm font-medium text-[#101828] outline-none transition-colors ${
                            errors.phone
                              ? "border-red-500 focus:border-red-500"
                              : "border-[#e5e7eb] focus:border-[#16a34a]"
                          }`}
                          type="tel"
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-xs text-red-500">{errors.phone}</p>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label
                        htmlFor="details"
                        className="text-xs font-semibold text-[#364153]"
                      >
                        Street Address & Building Details *
                      </label>
                      <input
                        id="details"
                        value={formData.details}
                        onChange={handleChange}
                        placeholder="Street name, building number, apartment, landmark"
                        className={`h-11 w-full rounded-xl border bg-white px-4 text-sm font-medium text-[#101828] outline-none transition-colors ${
                          errors.details
                            ? "border-red-500 focus:border-red-500"
                            : "border-[#e5e7eb] focus:border-[#16a34a]"
                        }`}
                        type="text"
                      />
                      {errors.details && (
                        <p className="text-xs text-red-500">{errors.details}</p>
                      )}
                    </div>

                    {/* Postal Code */}
                    <div className="flex flex-col gap-1.5 sm:col-span-2">
                      <label
                        htmlFor="postalCode"
                        className="text-xs font-semibold text-[#364153]"
                      >
                        Postal Code (Optional)
                      </label>
                      <div className="relative">
                        <FaEnvelope className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                          id="postalCode"
                          value={formData.postalCode}
                          onChange={handleChange}
                          placeholder="e.g. 11511"
                          className={`h-11 w-full rounded-xl border bg-white pr-4 pl-9 text-sm font-medium text-[#101828] outline-none transition-colors ${
                            errors.postalCode
                              ? "border-red-500 focus:border-red-500"
                              : "border-[#e5e7eb] focus:border-[#16a34a]"
                          }`}
                          type="text"
                        />
                      </div>
                      {errors.postalCode && (
                        <p className="text-xs text-red-500">
                          {errors.postalCode}
                        </p>
                      )}
                    </div>
                  </div>
                </section>

                {/* Payment Method */}
                <section className="rounded-2xl border border-[#f3f4f6] bg-white p-6 shadow-xs">
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-green-600">
                      <FaCreditCard className="h-4 w-4" />
                    </span>
                    <h2 className="text-lg font-bold text-[#101828]">
                      Payment Method
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {/* Cash */}
                    <div
                      onClick={() => setPaymentMethod("cash")}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all ${
                        paymentMethod === "cash"
                          ? "border-[#16a34a] bg-[#f0fdf4]/50 shadow-xs ring-1 ring-[#16a34a]"
                          : "border-[#e5e7eb] bg-white hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-green-600">
                          <FaMoneyBillWave className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#101828]">
                            Cash on Delivery
                          </p>
                          <p className="text-xs text-[#6a7282]">
                            Pay with cash when delivered
                          </p>
                        </div>
                      </div>
                      {paymentMethod === "cash" && (
                        <FaCheckCircle className="h-5 w-5 text-green-600" />
                      )}
                    </div>

                    {/* Online */}
                    <div
                      onClick={() => setPaymentMethod("online")}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all ${
                        paymentMethod === "online"
                          ? "border-[#16a34a] bg-[#f0fdf4]/50 shadow-xs ring-1 ring-[#16a34a]"
                          : "border-[#e5e7eb] bg-white hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-green-600">
                          <FaCreditCard className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#101828]">
                            Online Card
                          </p>
                          <p className="text-xs text-[#6a7282]">
                            Visa / Mastercard / Stripe
                          </p>
                        </div>
                      </div>
                      {paymentMethod === "online" && (
                        <FaCheckCircle className="h-5 w-5 text-green-600" />
                      )}
                    </div>
                  </div>
                </section>
              </div>

              {/* ========== Right Side - Order Summary ========== */}
              <div className="flex flex-col gap-6">
                <div className="sticky top-24 rounded-2xl border border-[#f3f4f6] bg-white p-6 shadow-xs">
                  <h3 className="mb-4 text-base font-bold text-[#101828]">
                    Order Summary ({totalItems}{" "}
                    {totalItems === 1 ? "item" : "items"})
                  </h3>

                  {/* Products List */}
                  <div className="mb-4 max-h-60 space-y-3 overflow-y-auto pr-1">
                    {products.map((item) => (
                      <div key={item._id} className="flex items-center gap-3">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-50 p-1">
                          <img
                            alt={item.product.title}
                            className="h-full w-full object-contain"
                            src={item.product.imageCover}
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-center">
                          <p className="line-clamp-1 text-xs font-semibold text-[#101828]">
                            {item.product.title}
                          </p>
                          <p className="text-xs text-[#6a7282]">
                            Qty: {item.count} × {item.price.toLocaleString()}{" "}
                            EGP
                          </p>
                        </div>
                        <span className="text-xs font-bold text-[#101828]">
                          {(item.price * item.count).toLocaleString()} EGP
                        </span>
                      </div>
                    ))}
                  </div>

                  <hr className="my-4 border-[#f3f4f6]" />

                  {/* Totals */}
                  <div className="flex flex-col gap-2.5 text-sm">
                    <div className="flex justify-between text-[#6a7282]">
                      <span>Subtotal</span>
                      <span className="font-semibold text-[#101828]">
                        {subtotal.toLocaleString()} EGP
                      </span>
                    </div>
                    <div className="flex justify-between text-[#6a7282]">
                      <span>Shipping</span>
                      <span className="font-semibold text-green-600">FREE</span>
                    </div>
                    <hr className="my-2 border-[#f3f4f6]" />
                    <div className="flex items-center justify-between text-base font-bold text-[#101828]">
                      <span>Total Amount</span>
                      <span className="text-xl text-green-600">
                        {total.toLocaleString()} EGP
                      </span>
                    </div>
                  </div>

                  {/* Coupon */}
                  <div className="mt-4 border-t border-[#f3f4f6] pt-4">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <FaTag className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
                        <input
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          onKeyDown={(e) =>
                            e.key === "Enter" &&
                            (e.preventDefault(), handleApplyCoupon())
                          }
                          placeholder="Coupon code"
                          className="h-10 w-full rounded-xl border border-[#e5e7eb] pl-9 pr-3 text-xs font-semibold uppercase tracking-wider text-[#101828] outline-none transition-colors focus:border-[#16a34a]"
                          type="text"
                          disabled={couponLoading}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleApplyCoupon}
                        disabled={couponLoading || !couponCode.trim()}
                        className="flex h-10 cursor-pointer items-center justify-center rounded-xl bg-gray-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {couponLoading ? "..." : "Apply"}
                      </button>
                    </div>
                    {couponMessage && (
                      <p
                        className={`mt-2 text-xs font-medium ${
                          couponMessage.type === "success"
                            ? "text-green-600"
                            : "text-red-500"
                        }`}
                      >
                        {couponMessage.text}
                      </p>
                    )}
                  </div>

                  {/* Submit Error */}
                  {submitError && (
                    <p className="mt-3 text-center text-sm font-medium text-red-500">
                      {submitError}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting || products.length === 0}
                    className="mt-6 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#15803d] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Processing...
                      </span>
                    ) : (
                      <>
                        <span>
                          {paymentMethod === "cash"
                            ? "Place Cash Order"
                            : "Place Online Order"}
                        </span>
                        <FaArrowRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-gray-500">
                    <FaShieldAlt className="h-4 w-4 text-emerald-600" />
                    <span>100% Secure Checkout Guaranteed</span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
