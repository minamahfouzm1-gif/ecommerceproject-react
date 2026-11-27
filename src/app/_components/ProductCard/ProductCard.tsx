"use client";

import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { LuArrowRightLeft, LuEye } from "react-icons/lu";
import AddButton from "../AddButton/AddButton";
import AddWishButton from "../AddButton/AddWishButton";
import type { ProductType } from "@/api/types/product.type";

type ProductCardProps = {
  product: ProductType;
  /** Optional label under the image (brand or category name) */
  subtitle?: string;
  /** Show title as main heading (default) or description */
  titleField?: "title" | "description";
};

export default function ProductCard({
  product,
  subtitle,
  titleField = "title",
}: ProductCardProps) {
  const productId = product.id || product._id;

  const hasDiscount =
    product.priceAfterDiscount > 0 &&
    product.priceAfterDiscount < product.price;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.price - product.priceAfterDiscount) / product.price) * 100,
      )
    : 0;

  const displayTitle =
    titleField === "description" ? product.description : product.title;

  const rating = product.ratingsAverage || 0;

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#e5e7eb] bg-white transition-shadow duration-200 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
      <div className="relative aspect-3/4 w-full overflow-hidden bg-white">
        {discountPercentage > 0 && (
          <span className="absolute top-3 left-3 z-10 rounded-md bg-[#fb2c36] px-2 py-1 text-xs leading-4 font-medium text-white">
            -{discountPercentage}%
          </span>
        )}

        <div className="absolute top-2 right-2 z-10 flex flex-col gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <AddWishButton
            id={productId}
            word=""
            classes="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-[#4a5565] shadow-[0_1px_3px_rgba(0,0,0,0.1)] transition-colors hover:bg-red-50 hover:text-red-500"
          />

          <Link
            aria-label="Compare products"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#4a5565] shadow-[0_1px_3px_rgba(0,0,0,0.1)] transition-colors hover:bg-green-600 hover:text-white"
            href="/products"
          >
            <LuArrowRightLeft />
          </Link>

          <Link
            aria-label="Quick view"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#4a5565] shadow-[0_1px_3px_rgba(0,0,0,0.1)] transition-colors hover:bg-green-600 hover:text-white"
            href={`/products/productdetails/${productId}`}
          >
            <LuEye />
          </Link>
        </div>

        <Link
          className="block h-full w-full"
          href={`/products/productdetails/${productId}`}
        >
          <img
            alt={product.title}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            src={product.imageCover}
          />
        </Link>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        {(subtitle || product.brand?.name) && (
          <p className="text-xs leading-4 font-medium text-[#6a7282]">
            {subtitle || product.brand?.name}
          </p>
        )}

        <Link href={`/products/productdetails/${productId}`}>
          <h3 className="line-clamp-2 text-sm leading-5 font-semibold text-[#101828] transition-colors hover:text-brand">
            {displayTitle}
          </h3>
        </Link>

        <div className="mt-1 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, index) => (
              <FaStar
                key={index}
                className={
                  index < Math.floor(rating)
                    ? "text-[#fcc800]"
                    : "text-[#d1d5dc]"
                }
              />
            ))}
          </div>
          <span className="text-xs leading-4 text-[#6a7282]">{rating}</span>
        </div>

        <div className="mt-auto pt-3">
          <div className="mb-3 flex items-baseline gap-2">
            {hasDiscount ? (
              <>
                <span className="text-base leading-6 font-bold text-[#101828]">
                  {product.priceAfterDiscount} EGP
                </span>
                <span className="text-xs leading-4 font-normal text-[#9ca3af] line-through">
                  {product.price} EGP
                </span>
              </>
            ) : (
              <span className="text-base leading-6 font-bold text-[#101828]">
                {product.price} EGP
              </span>
            )}
          </div>

          <AddButton
            id={productId}
            word="Add to Cart"
            classes="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-600 py-2 text-xs leading-4 font-medium text-white transition-colors hover:bg-[#15803d]"
          />
        </div>
      </div>
    </div>
  );
}
