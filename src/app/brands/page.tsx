import Link from "next/link";
import { FaLongArrowAltRight, FaTag } from "react-icons/fa";
import { getAllBrands } from "@/api/services/route.service";

export default async function BrandsPage() {
  const brands = await getAllBrands();

  return (
    <main className="flex-1">
      <div className="flex min-h-screen flex-col items-center bg-[#f9fafb] pb-10">
        {/* Header */}
        <div className="w-full bg-linear-to-br from-[#7f22fe] via-[#8e51ff] to-[#c27aff]">
          <div className="mx-auto flex w-full max-w-384 flex-col gap-6 px-4 py-12 md:py-16">
            <nav className="flex items-center gap-2 text-sm font-medium text-white">
              <Link href="/" className="transition-colors hover:text-white/80">
                Home
              </Link>
              <span>/</span>
              <span>Brands</span>
            </nav>

            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/95 shadow-lg">
                <FaTag className="text-2xl text-[#7f22fe]" />
              </div>

              <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold text-white md:text-4xl">
                  Top Brands
                </h1>
                <p className="text-base font-medium text-white">
                  Shop from your favorite brands
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Brands Grid */}
        <section className="mx-auto mt-10 w-full max-w-384 px-4">
          {brands.length === 0 ? (
            <p className="py-10 text-center text-gray-500">
              No brands available.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-5">
              {brands.map((brand) => (
                <Link
                  key={brand._id}
                  href={`/brands/${brand.slug}`}
                  className="group flex flex-col items-center rounded-2xl border border-[#f3f4f6] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#e9d5ff] hover:shadow-lg"
                >
                  <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl bg-[#f9fafb] p-4">
                    <img
                      src={brand.image}
                      alt={brand.name}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="mt-3 w-full truncate text-center text-sm font-semibold text-[#101828]">
                    {brand.name}
                  </h3>

                  <div className="mt-1 flex h-4 items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex items-center gap-1 text-xs font-medium text-[#7f22fe]">
                      View Products
                      <FaLongArrowAltRight className="text-[10px]" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
