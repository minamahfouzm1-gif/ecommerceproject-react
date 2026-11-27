"use client";

import { useMemo, useState } from "react";
import type {
  ProductType,
  CategoryType,
  BrandType,
} from "@/api/types/product.type";
import Link from "next/link";
import { FaStar, FaSearch } from "react-icons/fa";
import {
  LuX,
  LuSlidersHorizontal,
  LuGrid3X3,
  LuList,
  LuChevronLeft,
  LuChevronRight,
  LuRotateCcw,
} from "react-icons/lu";
import AddButton from "@/app/_components/AddButton/AddButton";
import AddWishButton from "@/app/_components/AddButton/AddWishButton";
import ProductCard from "@/app/_components/ProductCard/ProductCard";

interface ProductsClientProps {
  products: ProductType[];
  categories: CategoryType[];
  brands: BrandType[];
  pageTitle?: string;
  category?: CategoryType;
}

const ITEMS_PER_PAGE = 12;

const pricePresets = [
  { label: "Under 500", value: 500 },
  { label: "Under 1K", value: 1000 },
  { label: "Under 5K", value: 5000 },
  { label: "Under 10K", value: 10000 },
];

const sortOptions = [
  { label: "Relevance", value: "relevance" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top Rated", value: "rating-desc" },
  { label: "Name: A to Z", value: "title-asc" },
];

const getProductPrice = (product: ProductType) =>
  product.priceAfterDiscount > 0 && product.priceAfterDiscount < product.price
    ? product.priceAfterDiscount
    : product.price;

export default function ProductsClient({
  products,
  categories,
  brands,
  pageTitle = "All Products",
  category,
}: ProductsClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("relevance");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    const result = products.filter((product) => {
      const searchableText = [
        product.title,
        product.description,
        product.brand?.name,
        product.category?.name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = !search || searchableText.includes(search);

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category?._id);

      const matchesBrand =
        selectedBrands.length === 0 ||
        selectedBrands.includes(product.brand?._id);

      const price = getProductPrice(product);

      const matchesMin = minPrice === "" || price >= Number(minPrice);
      const matchesMax = maxPrice === "" || price <= Number(maxPrice);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesMin &&
        matchesMax
      );
    });

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => getProductPrice(a) - getProductPrice(b));
        break;

      case "price-desc":
        result.sort((a, b) => getProductPrice(b) - getProductPrice(a));
        break;

      case "rating-desc":
        result.sort((a, b) => b.ratingsAverage - a.ratingsAverage);
        break;

      case "title-asc":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;

      default:
        break;
    }

    return result;
  }, [
    products,
    searchTerm,
    selectedCategories,
    selectedBrands,
    minPrice,
    maxPrice,
    sortBy,
  ]);

  // Pagination
  const totalProducts = filteredProducts.length;
  const totalPages = Math.ceil(totalProducts / ITEMS_PER_PAGE);

  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1));

  const startIndex =
    totalProducts === 0 ? 0 : (safeCurrentPage - 1) * ITEMS_PER_PAGE;

  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  // Active filters
  const hasActiveFilters =
    searchTerm.trim() !== "" ||
    selectedCategories.length > 0 ||
    selectedBrands.length > 0 ||
    minPrice !== "" ||
    maxPrice !== "";

  const toggleCategory = (id: string) => {
    setSelectedCategories((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );

    setCurrentPage(1);
  };

  const toggleBrand = (id: string) => {
    setSelectedBrands((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );

    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setMinPrice("");
    setMaxPrice("");
    setSortBy("relevance");
    setCurrentPage(1);
  };

  const removeCategory = (id: string) => {
    setSelectedCategories((previous) => previous.filter((item) => item !== id));

    setCurrentPage(1);
  };

  const removeBrand = (id: string) => {
    setSelectedBrands((previous) => previous.filter((item) => item !== id));

    setCurrentPage(1);
  };

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  // Filters sidebar
  const filtersSidebar = (
    <div className="rounded-2xl border border-[#f3f4f6] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
      <div className="flex flex-col gap-6">
        {/* Categories */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base leading-6 font-bold text-[#101828]">
              Categories
            </h3>
          </div>

          <div className="scrollbar-thin max-h-52 space-y-2 overflow-y-auto pr-1">
            {categories.map((category) => (
              <label
                key={category._id}
                className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#4a5565] transition-colors hover:text-[#101828]"
              >
                <input
                  checked={selectedCategories.includes(category._id)}
                  onChange={() => toggleCategory(category._id)}
                  className="h-4 w-4 cursor-pointer rounded border-[#e5e7eb] accent-[#16a34a]"
                  type="checkbox"
                />

                <span className="truncate">{category.name}</span>
              </label>
            ))}
          </div>
        </div>

        <hr className="border-[#f3f4f6]" />

        {/* Price Range */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base leading-6 font-bold text-[#101828]">
              Price Range
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-[#6a7282]">
                Min (EGP)
              </label>

              <input
                min="0"
                placeholder="0"
                value={minPrice}
                onChange={(event) => {
                  setMinPrice(event.target.value);
                  setCurrentPage(1);
                }}
                className="h-10 w-full rounded-lg border border-[#e5e7eb] px-3 text-sm font-medium text-[#364153] outline-none transition-colors focus:border-[#16a34a]"
                type="number"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-[#6a7282]">
                Max (EGP)
              </label>

              <input
                min="0"
                placeholder="No limit"
                value={maxPrice}
                onChange={(event) => {
                  setMaxPrice(event.target.value);
                  setCurrentPage(1);
                }}
                className="h-10 w-full rounded-lg border border-[#e5e7eb] px-3 text-sm font-medium text-[#364153] outline-none transition-colors focus:border-[#16a34a]"
                type="number"
              />
            </div>
          </div>

          <div className="mt-1 flex flex-wrap gap-2">
            {pricePresets.map((preset) => {
              const isSelected =
                maxPrice === String(preset.value) && minPrice === "";

              return (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => {
                    if (isSelected) {
                      // Clicking the selected preset again removes it
                      setMaxPrice("");
                      setMinPrice("");
                    } else {
                      // Selecting another preset replaces the previous range
                      setMinPrice("");
                      setMaxPrice(String(preset.value));
                    }

                    setCurrentPage(1);
                  }}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-all ${
                    isSelected
                      ? "bg-[#16a34a] text-white"
                      : "bg-[#f3f4f6] text-[#4a5565] hover:bg-[#e5e7eb]"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <hr className="border-[#f3f4f6]" />

        {/* Brands */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base leading-6 font-bold text-[#101828]">
              Brands
            </h3>
          </div>

          <div className="scrollbar-thin max-h-52 space-y-2 overflow-y-auto pr-1">
            {brands.map((brand) => (
              <label
                key={brand._id}
                className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#4a5565] transition-colors hover:text-[#101828]"
              >
                <input
                  checked={selectedBrands.includes(brand._id)}
                  onChange={() => toggleBrand(brand._id)}
                  className="h-4 w-4 cursor-pointer rounded border-[#e5e7eb] accent-[#16a34a]"
                  type="checkbox"
                />

                <span className="truncate">{brand.name}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f9fafb] pb-12">
      {/* Header */}
      <section className="border-b border-[#f3f4f6] bg-white">
        <div className="mx-auto flex w-full max-w-384 flex-col gap-4 px-4 py-6 md:py-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-sm font-medium text-[#6a7282]"
          >
            <Link className="transition-colors hover:text-brand" href="/">
              Home
            </Link>

            <span aria-hidden="true" className="text-[#d1d5dc]">
              /
            </span>

            <span className="font-semibold text-[#101828]">{pageTitle}</span>
          </nav>

          <div className="relative max-w-2xl">
            <FaSearch className="absolute top-1/2 left-4 -translate-y-1/2 text-[#99a1af]" />

            <input
              placeholder="Search for products, brands, or categories..."
              className="h-13 w-full rounded-xl border border-[#e5e7eb] bg-white pr-10 pl-12 text-base font-medium text-[#101828] placeholder-[#99a1af] shadow-xs outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-[#16a34a]/10"
              type="text"
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setCurrentPage(1);
              }}
            />

            {searchTerm && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchTerm("");
                  setCurrentPage(1);
                }}
                className="absolute top-1/2 right-4 -translate-y-1/2 text-[#6a7282] hover:text-[#101828]"
              >
                <LuX />
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto mt-6 flex w-full max-w-384 flex-col gap-8 px-4 lg:flex-row">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24">{filtersSidebar}</div>
        </aside>

        {/* Mobile Filters */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowMobileFilters((previous) => !previous)}
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-semibold text-[#101828] shadow-xs"
            >
              <LuSlidersHorizontal className="h-4 w-4 text-brand" />

              <span>{showMobileFilters ? "Hide Filters" : "Filters"}</span>
            </button>

            <span className="text-sm font-medium text-[#6a7282]">
              {totalProducts} Products
            </span>
          </div>

          {showMobileFilters && <div className="mt-4">{filtersSidebar}</div>}
        </div>

        <main className="flex-1">
          {/* Products Toolbar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#f3f4f6] bg-white p-4 shadow-xs">
            <div className="flex flex-wrap items-center gap-3">
              {/* Grid / List buttons */}
              <div className="flex items-center rounded-lg border border-[#e5e7eb] bg-gray-50/60 p-1">
                <button
                  type="button"
                  title="Grid view"
                  aria-label="Grid view"
                  onClick={() => setViewMode("grid")}
                  className={`flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-md transition-all ${
                    viewMode === "grid"
                      ? "bg-[#16a34a] font-bold text-white shadow-xs"
                      : "text-[#6a7282] hover:bg-white hover:text-[#101828]"
                  }`}
                >
                  <LuGrid3X3 className="h-4.5 w-4.5" />
                </button>

                <button
                  type="button"
                  title="List view"
                  aria-label="List view"
                  onClick={() => setViewMode("list")}
                  className={`flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-md transition-all ${
                    viewMode === "list"
                      ? "bg-[#16a34a] font-bold text-white shadow-xs"
                      : "text-[#6a7282] hover:bg-white hover:text-[#101828]"
                  }`}
                >
                  <LuList className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Showing products */}
              <span className="text-sm font-medium text-[#6a7282]">
                Showing{" "}
                <strong className="text-[#101828]">
                  {totalProducts === 0 ? 0 : startIndex + 1}-
                  {Math.min(startIndex + ITEMS_PER_PAGE, totalProducts)}
                </strong>{" "}
                of <strong className="text-[#101828]">{totalProducts}</strong>{" "}
                products
              </span>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <label
                htmlFor="sortBy"
                className="text-sm font-medium text-[#6a7282]"
              >
                Sort by:
              </label>

              <select
                id="sortBy"
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value);
                  setCurrentPage(1);
                }}
                className="cursor-pointer rounded-lg border border-[#e5e7eb] bg-white px-3 py-2 text-sm font-medium text-[#364153] outline-none transition-colors focus:border-[#16a34a]"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Filters - directly under Showing / Toolbar */}
          {hasActiveFilters && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[#6a7282]">
                Active Filters:
              </span>

              {searchTerm.trim() && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                  Search: “{searchTerm}”
                  <button
                    type="button"
                    aria-label="Remove search filter"
                    onClick={() => {
                      setSearchTerm("");
                      setCurrentPage(1);
                    }}
                    className="hover:text-emerald-950"
                  >
                    <LuX className="h-3 w-3" />
                  </button>
                </span>
              )}

              {selectedCategories.map((id) => {
                const category = categories.find((item) => item._id === id);

                if (!category) return null;

                return (
                  <span
                    key={id}
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800"
                  >
                    {category.name}

                    <button
                      type="button"
                      aria-label={`Remove ${category.name} filter`}
                      onClick={() => removeCategory(id)}
                      className="hover:text-emerald-950"
                    >
                      <LuX className="h-3 w-3" />
                    </button>
                  </span>
                );
              })}

              {selectedBrands.map((id) => {
                const brand = brands.find((item) => item._id === id);

                if (!brand) return null;

                return (
                  <span
                    key={id}
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800"
                  >
                    {brand.name}

                    <button
                      type="button"
                      aria-label={`Remove ${brand.name} filter`}
                      onClick={() => removeBrand(id)}
                      className="hover:text-emerald-950"
                    >
                      <LuX className="h-3 w-3" />
                    </button>
                  </span>
                );
              })}

              {minPrice !== "" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                  Min: {minPrice} EGP
                  <button
                    type="button"
                    aria-label="Remove minimum price filter"
                    onClick={() => {
                      setMinPrice("");
                      setCurrentPage(1);
                    }}
                    className="hover:text-emerald-950"
                  >
                    <LuX className="h-3 w-3" />
                  </button>
                </span>
              )}

              {maxPrice !== "" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
                  Max: {maxPrice} EGP
                  <button
                    type="button"
                    aria-label="Remove maximum price filter"
                    onClick={() => {
                      setMaxPrice("");
                      setCurrentPage(1);
                    }}
                    className="hover:text-emerald-950"
                  >
                    <LuX className="h-3 w-3" />
                  </button>
                </span>
              )}

              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-semibold text-red-600 hover:underline"
              >
                Clear all
              </button>
            </div>
          )}

          {/* No Results */}
          {totalProducts === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#e5e7eb] bg-white p-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 text-gray-400 shadow-inner">
                <FaSearch className="h-8 w-8" />
              </div>

              <h3 className="mt-4 text-lg font-bold text-[#101828]">
                No matching products found
              </h3>

              <p className="mt-1 max-w-md text-sm text-[#6a7282]">
                We couldn't find any products matching your current filters. Try
                broadening your search or clearing some filters.
              </p>

              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-green-600 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#15803d]"
              >
                <LuRotateCcw className="h-4 w-4" />
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              {/* Products Grid / List */}
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 gap-5 sd:grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
                    : "flex flex-col gap-4"
                }
              >
                {visibleProducts.map((product) => {
                  const productId = product.id || product._id;
                  const discountPercentage =
                    product.price > 0 &&
                    product.priceAfterDiscount > 0 &&
                    product.priceAfterDiscount < product.price
                      ? Math.round(
                          ((product.price - product.priceAfterDiscount) /
                            product.price) *
                            100,
                        )
                      : 0;

                  const finalPrice = getProductPrice(product);
                  const isInStock = product.quantity > 0;

                  return viewMode === "list" ? (
                    /* ================= LIST VIEW ================= */
                    <div
                      key={productId}
                      className="group flex flex-col gap-4 rounded-xl border border-[#e5e7eb] bg-white p-4 transition-all duration-200 hover:border-[#d1d5db] hover:shadow-[0_4px_18px_rgba(0,0,0,0.06)] sm:flex-row sm:items-center"
                    >
                      <Link
                        href={`/products/productdetails/${productId}`}
                        className="relative flex h-44 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f9fafb] sm:h-32 sm:w-32"
                      >
                        {discountPercentage > 0 && (
                          <span className="absolute top-2 left-2 z-10 rounded-md bg-[#fb2c36] px-2 py-1 text-xs font-semibold text-white">
                            -{discountPercentage}%
                          </span>
                        )}
                        <img
                          src={product.imageCover}
                          alt={product.title}
                          className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col gap-2">
                        <div>
                          <p className="text-xs font-medium text-[#6a7282]">
                            {product.brand?.name || product.category?.name}
                          </p>
                          <Link href={`/products/productdetails/${productId}`}>
                            <h3 className="line-clamp-2 text-base font-semibold text-[#101828] transition-colors hover:text-brand">
                              {product.title}
                            </h3>
                          </Link>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, index) => (
                              <FaStar
                                key={index}
                                className={
                                  index < Math.floor(product.ratingsAverage || 0)
                                    ? "text-[#fcc800]"
                                    : "text-[#d1d5dc]"
                                }
                              />
                            ))}
                          </div>
                          <span className="text-xs text-[#6a7282]">
                            {product.ratingsAverage}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-row items-center justify-between gap-4 border-t border-[#f3f4f6] pt-4 sm:min-w-48 sm:flex-col sm:items-end sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                        <div className="flex flex-col gap-1 sm:items-end">
                          <span className="text-xl font-bold text-[#16a34a]">
                            {finalPrice} EGP
                          </span>
                          {discountPercentage > 0 && (
                            <span className="text-sm text-[#9ca3af] line-through">
                              {product.price} EGP
                            </span>
                          )}
                          <span
                            className={`mt-1 text-xs font-semibold ${
                              isInStock ? "text-[#16a34a]" : "text-red-500"
                            }`}
                          >
                            {isInStock ? "In Stock" : "Out of Stock"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <AddWishButton
                            id={productId}
                            word=""
                            classes="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#e5e7eb] bg-white text-[#6a7282] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                          />
                          <div className="min-w-32">
                            <AddButton
                              id={productId}
                              word="Add to Cart"
                              classes="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#15803d]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* ================= GRID VIEW ================= */
                    <ProductCard
                      key={productId}
                      product={product}
                      titleField="description"
                    />
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={safeCurrentPage === 1}
                    onClick={() => goToPage(safeCurrentPage - 1)}
                    aria-label="Previous page"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#e5e7eb] bg-white text-[#4a5565] transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <LuChevronLeft className="h-5 w-5" />
                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1,
                  ).map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => goToPage(page)}
                      className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-sm font-semibold transition-all ${
                        safeCurrentPage === page
                          ? "bg-[#16a34a] text-white shadow-sm"
                          : "border border-[#e5e7eb] bg-white text-[#4a5565] hover:bg-gray-50 hover:text-[#101828]"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={safeCurrentPage === totalPages}
                    onClick={() => goToPage(safeCurrentPage + 1)}
                    aria-label="Next page"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#e5e7eb] bg-white text-[#4a5565] transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <LuChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
