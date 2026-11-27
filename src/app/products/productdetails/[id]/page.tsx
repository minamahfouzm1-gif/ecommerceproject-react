import type { ProductType } from "@/api/types/product.type";
import ProductTabs from "@/app/_components/ProductTabs/ProductTabs";
import { getProductsByCategory } from "@/api/services/route.service";
import ProductGallery from "@/app/_components/ProductGallery/ProductGallery";
import RelatedProducts from "@/app/_components/RelatedProducts/RelatedProducts";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FaStar,
  FaRegStar,
  FaStarHalfAlt,
  FaAngleRight,
  FaRegHeart,
  FaShareAlt,
} from "react-icons/fa";
import { FaTruck, FaRotateLeft, FaShieldHalved } from "react-icons/fa6";
import ProductPurchasePanel from "@/app/_components/ProductPurchasePanel/ProductPurchasePanel";

interface ProductDetailsProps {
  params: Promise<{ id: string }>;
}

function RatingStars({ rating }: { rating: number }) {
  const normalizedRating = Math.max(0, Math.min(5, rating || 0));
  const roundedRating = Math.round(normalizedRating * 2) / 2;
  const fullStars = Math.floor(roundedRating);
  const hasHalfStar = roundedRating % 1 !== 0;

  return (
    <div className="flex items-center gap-0.5 text-amber-400">
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index}>
          {index < fullStars ? (
            <FaStar />
          ) : index === fullStars && hasHalfStar ? (
            <FaStarHalfAlt />
          ) : (
            <FaRegStar className="text-[#d1d5dc]" />
          )}
        </span>
      ))}
    </div>
  );
}

export default async function ProductDetails({ params }: ProductDetailsProps) {
  const { id } = await params;

  let singleProduct: ProductType;

  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
      { cache: "no-store" },
    );

    if (!res.ok) notFound();

    const data = await res.json();

    if (!data.data) notFound();

    singleProduct = data.data;
  } catch {
    notFound();
  }

  const {
    title,
    description,
    price,
    priceAfterDiscount,
    quantity,
    sold,
    imageCover,
    images,
    category,
    brand,
    ratingsAverage,
    ratingsQuantity,
  } = singleProduct;

  const finalPrice =
    priceAfterDiscount > 0 && priceAfterDiscount < price
      ? priceAfterDiscount
      : price;

  const inStock = quantity > 0;

  const productImages = Array.from(
    new Set([imageCover, ...images].filter(Boolean)),
  );
  // Related Products
  let relatedProducts: ProductType[] = [];

  try {
    const products = await getProductsByCategory(category._id);

    relatedProducts = products
      .filter((product) => (product.id || product._id) !== id)
      .slice(0, 10);
  } catch (error) {
    console.error("Failed to load related products:", error);
  }

  return (
    <div className="min-h-screen bg-white pt-4 pb-10">
      <div className="mx-auto w-full max-w-384 px-4">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-10 flex flex-wrap items-center gap-y-1 text-sm font-medium text-[#6a7282]"
        >
          <Link
            href="/"
            className="flex items-center gap-1.5 transition-colors hover:text-brand"
          >
            Home <FaAngleRight />
          </Link>
          <Link
            href={`/products?category=${category.slug}`}
            className="transition-colors hover:text-brand"
          >
            {category.name}
          </Link>
          <FaAngleRight />
          <span className="min-w-0 text-[#101828]">{title}</span>{" "}
          <FaAngleRight />
        </nav>

        {/* Product Main Section */}
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Product Gallery */}
          <div className="w-full lg:w-1/4 lg:shrink-0">
            <div className="rounded-xl bg-white p-4 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.1)]">
              <div className="relative aspect-11/15 w-full overflow-hidden rounded-lg bg-white">
                <ProductGallery images={productImages} title={title} />
              </div>
            </div>
          </div>

          {/* Product Information */}
          <div className="w-full lg:min-w-0 lg:flex-1">
            <div className="flex flex-col rounded-xl bg-white p-6 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.1)]">
              {/* Category & Brand */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#f0fdf4] px-3 py-1.5 text-xs font-medium text-[#15803d]">
                  {category.name}
                </span>

                <span className="rounded-full bg-[#f3f4f6] px-3 py-1.5 text-xs font-medium text-[#364153]">
                  {brand.name}
                </span>
              </div>

              {/* Title */}
              <h1 className="mt-4 text-2xl font-bold text-[#101828] md:text-3xl">
                {title}
              </h1>

              {/* Rating */}
              <div className="mt-3 flex items-center gap-3">
                <RatingStars rating={ratingsAverage} />

                <span className="text-sm font-medium text-[#4a5565]">
                  {ratingsAverage} ({ratingsQuantity} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-bold text-[#101828]">
                  {finalPrice.toLocaleString("en-US")} EGP
                </span>

                {finalPrice < price && (
                  <>
                    <span className="text-lg text-[#9ca3af] line-through">
                      {price.toLocaleString("en-US")} EGP
                    </span>

                    <span className="rounded-md bg-red-50 px-2 py-1 text-xs font-semibold text-red-600">
                      -{Math.round(((price - finalPrice) / price) * 100)}%
                    </span>
                  </>
                )}
              </div>

              {/* Stock */}
              <div className="mt-6">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium ${
                    inStock
                      ? "bg-[#f0fdf4] text-[#008236]"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      inStock ? "bg-[#00c950]" : "bg-red-500"
                    }`}
                  />

                  {inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              {/* Description */}
              <p className="mt-6 border-t border-[#f3f4f6] pt-5 text-base leading-[26px] font-medium text-[#4a5565]">
                {description}
              </p>

              {/* Quantity & Total Price */}
              <ProductPurchasePanel
                price={finalPrice}
                stock={quantity}
                id={id}
              />

              <div className="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  className="flex h-13 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-[#e5e7eb] px-4 text-base font-medium text-[#364153] transition-colors hover:bg-[#f9fafb]"
                >
                  <FaRegHeart />
                  Add to Wishlist
                </button>

                <Link
                  href="https://api.whatsapp.com/send?text=شوف%20المشروع%20بتاعي%20https://yourwebsite.com"
                  type="button"
                  aria-label="Share product"
                  className="flex h-13 w-14 cursor-pointer items-center justify-center rounded-lg border-2 border-[#e5e7eb] text-[#364153] hover:bg-[#f9fafb]"
                >
                  <FaShareAlt />
                </Link>
              </div>

              {/* Services */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#f3f4f6] pt-6 sm:grid-cols-3">
                {[
                  {
                    icon: FaTruck,
                    title: "Free Delivery",
                    subtitle: "Orders over 500 EGP",
                  },
                  {
                    icon: FaRotateLeft,
                    title: "30 Days Return",
                    subtitle: "Money back",
                  },
                  {
                    icon: FaShieldHalved,
                    title: "Secure Payment",
                    subtitle: "100% Protected",
                  },
                ].map((service) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.title}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#dcfce7]">
                        <Icon className="text-xl text-[#0f8039]" />
                      </div>

                      <div>
                        <h4 className="text-sm font-medium text-[#101828]">
                          {service.title}
                        </h4>
                        <p className="text-xs font-medium text-[#6a7282]">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <ProductTabs
          productId={id}
          description={description}
          category={category.name}
          brand={brand.name}
          price={finalPrice}
          quantity={quantity}
          sold={sold}
          ratingsAverage={ratingsAverage}
          ratingsQuantity={ratingsQuantity}
        />

        <RelatedProducts
          products={relatedProducts}
          categoryName={category.name}
        />
      </div>
    </div>
  );
}
