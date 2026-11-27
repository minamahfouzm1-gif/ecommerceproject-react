"use client";

import type { ProductType } from "@/api/types/product.type";
import Link from "next/link";
import ProductCard from "@/app/_components/ProductCard/ProductCard";

interface BrandProductsClientProps {
  products: ProductType[];
  brandName: string;
  brandImage: string;
}

export default function BrandProductsClient({
  products,
  brandName,
  brandImage,
}: BrandProductsClientProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#f9fafb]">
      {/* Dynamic Brand Header */}
      <div className="w-full bg-linear-to-br from-[#16a34a] via-[#22c55e] to-[#4ade80]">
        <div className="mx-auto flex w-full max-w-384 flex-col gap-6 px-4 py-12 md:py-14">
          <nav className="flex flex-wrap items-center gap-2 text-sm font-medium text-white">
            <Link href="/" className="transition-colors hover:text-white/80">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/brands"
              className="transition-colors hover:text-white/80"
            >
              Brands
            </Link>
            <span>/</span>
            <span>{brandName}</span>
          </nav>

          <div className="flex items-center gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white/95 shadow-[0_8px_25px_rgba(0,0,0,0.15)]">
              <img
                alt={brandName}
                src={brandImage}
                className="h-full w-full object-contain p-2"
              />
            </div>

            <div className="flex flex-col gap-1">
              <h1 className="text-3xl font-bold text-white md:text-4xl">
                {brandName}
              </h1>
              <p className="text-base font-medium text-white/90">
                Official brand products at FreshCart
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-384 flex-1 px-4 py-8">
        <p className="mb-6 text-sm font-medium text-[#6a7282]">
          Showing {products.length} products
        </p>

        {products.length === 0 ? (
          <div className="rounded-2xl border border-[#f3f4f6] bg-white p-12 text-center">
            <h2 className="text-lg font-bold text-[#101828]">
              No products found
            </h2>
            <p className="mt-1 text-sm text-[#6a7282]">
              No products found for this brand at the moment.
            </p>
            <Link
              href="/brands"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803d]"
            >
              Browse all brands
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id || product._id}
                product={product}
                subtitle={brandName}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
