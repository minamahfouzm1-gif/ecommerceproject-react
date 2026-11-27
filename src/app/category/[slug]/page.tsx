import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LuLayers } from "react-icons/lu";

import {
  getShopCategory,
  getProductsByCategory,
} from "@/api/services/route.service";
import ProductCard from "@/app/_components/ProductCard/ProductCard";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  const categories = await getShopCategory();
  const category = categories.find((item) => item.slug === slug);

  if (!category) notFound();

  const products = await getProductsByCategory(category._id);

  return (
    <main className="flex-1">
      <div className="flex min-h-screen flex-col bg-[#f9fafb]">
        {/* Header */}
        <section className="w-full bg-linear-to-br from-[#16a34a] via-[#22c55e] to-[#4ade80]">
          <div className="mx-auto flex w-full max-w-384 flex-col gap-6 px-4 py-12 md:py-14">
            <nav className="flex flex-wrap items-center gap-2 text-sm font-medium text-white">
              <Link href="/" className="transition-colors hover:text-white/80">
                Home
              </Link>
              <span>/</span>
              <Link
                href="/categories"
                className="transition-colors hover:text-white/80"
              >
                Categories
              </Link>
              <span>/</span>
              <span>{category.name}</span>
            </nav>

            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white/95 shadow-lg">
                {category.image ? (
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={64}
                    height={64}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <LuLayers className="text-3xl text-green-600" />
                )}
              </div>

              <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold text-white md:text-4xl">
                  {category.name}
                </h1>
                <p className="text-base font-medium text-white/90">
                  Browse our selection of {category.name}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="mx-auto w-full max-w-384 flex-1 px-4 py-8">
          <p className="mb-6 text-sm font-medium text-[#6a7282]">
            Showing {products.length} products
          </p>

          {products.length === 0 ? (
            <div className="rounded-2xl border border-[#f3f4f6] bg-white p-12 text-center">
              <h2 className="text-lg font-bold text-[#101828]">
                No products found
              </h2>
              <p className="mt-1 text-sm text-[#6a7282]">
                No products found in this category at the moment.
              </p>
              <Link
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803d]"
                href="/products"
              >
                Browse all products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {products.map((product) => (
                <ProductCard
                  key={product.id || product._id}
                  product={product}
                  subtitle={category.name}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
