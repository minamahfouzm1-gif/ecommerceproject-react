import Link from "next/link";
import { FaShoppingCart, FaHome, FaArrowLeft } from "react-icons/fa";

export default function NotFound() {
  return (
    <main className="flex-1">
      {" "}
      <div className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#FAFCFB] px-4 py-12">
        {" "}
        <div className="pointer-events-none absolute top-1/4 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#16A34A]/8 blur-3xl" />
        <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center">
          {/* Illustration */}
          <div className="relative mb-6">
            <div
              className="relative flex h-36 w-44 items-center justify-center rounded-3xl border border-gray-100 bg-white sm:h-44 sm:w-52"
              style={{
                boxShadow:
                  "rgba(22, 163, 74, 0.12) 0px 20px 40px -15px, rgba(0, 0, 0, 0.04) 0px 10px 25px -5px",
              }}
            >
              <FaShoppingCart className="h-16 w-16 text-[#16A34A] sm:h-20 sm:w-20" />

              <div className="absolute -top-3 -right-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A] text-xs font-extrabold text-white shadow-lg shadow-[#16A34A]/30 ring-4 ring-white sm:-top-4 sm:-right-4 sm:h-14 sm:w-14 sm:text-sm">
                404
              </div>
            </div>
          </div>

          {/* Decoration */}
          <div className="mb-6 flex items-center justify-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            <svg
              className="h-3 w-7 text-[#16A34A]"
              viewBox="0 0 28 12"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 3C7 10 21 10 26 3"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            </svg>
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
          </div>

          {/* Text */}
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-[#101828] sm:text-4xl">
            Oops! Nothing Here
          </h1>

          <p className="mx-auto mb-8 max-w-md text-sm leading-relaxed text-[#6A7282] sm:text-base">
            Looks like this page went out of stock! Don't worry,
            <br className="hidden sm:inline" /> there's plenty more fresh
            content to explore.
          </p>

          {/* Actions */}
          <div className="mb-12 flex w-full max-w-sm flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#16A34A] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#16A34A]/25 transition-all duration-200 hover:bg-[#15803D] hover:shadow-xl hover:shadow-[#16A34A]/30 active:scale-95 sm:flex-1"
            >
              <FaHome className="h-4 w-3" />
              Go to Homepage
            </Link>

            <Link
              href="/"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-gray-200/80 bg-white px-6 py-3 text-sm font-bold text-[#101828] shadow-xs transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 active:scale-95 sm:flex-1"
            >
              <FaArrowLeft className="h-4 w-4 text-gray-600" />
              Go Back
            </Link>
          </div>

          {/* Popular Destinations */}
          <div
            className="w-full max-w-lg rounded-2xl border border-gray-100 bg-white p-6 text-center"
            style={{
              boxShadow:
                "rgba(0, 0, 0, 0.04) 0px 4px 20px -2px, rgba(0, 0, 0, 0.02) 0px 2px 6px -1px",
            }}
          >
            <span className="mb-4 block text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
              Popular Destinations
            </span>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/products"
                className="rounded-xl bg-[#E8F8EE] px-4 py-2 text-xs font-semibold text-[#16A34A] transition-colors hover:bg-[#DCFCE7] sm:text-sm"
              >
                All Products
              </Link>

              <Link
                href="/categories"
                className="rounded-xl bg-[#F1F5F9] px-4 py-2 text-xs font-semibold text-[#475467] transition-colors hover:bg-gray-200/80 sm:text-sm"
              >
                Categories
              </Link>

              <Link
                href="/products?sort=rating"
                className="rounded-xl bg-[#F1F5F9] px-4 py-2 text-xs font-semibold text-[#475467] transition-colors hover:bg-gray-200/80 sm:text-sm"
              >
                Top Rated
              </Link>

              <Link
                href="/contactus"
                className="rounded-xl bg-[#F1F5F9] px-4 py-2 text-xs font-semibold text-[#475467] transition-colors hover:bg-gray-200/80 sm:text-sm"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
