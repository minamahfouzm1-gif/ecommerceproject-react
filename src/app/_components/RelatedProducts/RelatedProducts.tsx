"use client";

import { useRef } from "react";
import { FaAngleRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import ProductCard from "../ProductCard/ProductCard";
import type { ProductType } from "@/api/types/product.type";

import "swiper/css";
import "swiper/css/navigation";

type RelatedProductsProps = {
  products: ProductType[];
  categoryName: string;
};

export default function RelatedProducts({
  products,
  categoryName,
}: RelatedProductsProps) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  if (!products.length) return null;

  return (
    <section className="mt-18">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="h-8 w-1.5 shrink-0 rounded-full bg-linear-to-b from-[#00bc7d] to-[#007a55]" />

          <h2 className="text-2xl leading-8 font-bold text-[#1e2939]">
            You May Also Like
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            ref={prevRef}
            type="button"
            aria-label="Previous products"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#f3f4f6] text-[#4a5565] transition-colors hover:bg-[#e5e7eb] hover:text-[#101828]"
          >
            <FaAngleRight className="h-5 w-5 rotate-180" />
          </button>

          <button
            ref={nextRef}
            type="button"
            aria-label="Next products"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#f3f4f6] text-[#4a5565] transition-colors hover:bg-[#e5e7eb] hover:text-[#101828]"
          >
            <FaAngleRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView="auto"
        watchOverflow
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onSwiper={(swiper) => {
          if (
            swiper.params.navigation &&
            typeof swiper.params.navigation !== "boolean"
          ) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;

            swiper.navigation.destroy();
            swiper.navigation.init();
            swiper.navigation.update();
          }
        }}
        className="w-full pb-2!"
      >
        {products.map((product) => (
          <SwiperSlide
            key={product.id || product._id}
            className="!h-auto !w-[233px] flex"
          >
            <div className="w-full">
              <ProductCard
                product={product}
                subtitle={product.category?.name || categoryName}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
