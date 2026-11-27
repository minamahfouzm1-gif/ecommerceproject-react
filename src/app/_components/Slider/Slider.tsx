"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";
import {
  FaTruck,
  FaRotateLeft,
  FaShieldHalved,
  FaHeadphones,
} from "react-icons/fa6";

export default function Slider({
  spaceBetween = 0,
  slidesPerView = 1,
  listOfImages,
}: {
  spaceBetween?: number;
  slidesPerView?: number;
  listOfImages: string[];
}) {
  const slidesContent = [
    {
      title: "Fresh Products Delivered\nto your Door",
      description: "Get 20% off your first order",
      firstButton: "Shop Now",
      firstLink: "/products",
      secondButton: "View Deals",
      secondLink: "/products",
      gradient: "from-[#00c950]/90 to-[#05df72]/50",
    },
    {
      title: "Quality Everyday Essentials\nfor You",
      description: "Free shipping on orders over 500 EGP",
      firstButton: "Explore Products",
      firstLink: "/products",
      secondButton: "Browse Categories",
      secondLink: "/categories",
      gradient: "from-[#16a34a]/90 to-[#22c55e]/60",
    },
    {
      title: "Top Brands & Fresh Deals\nEvery Day",
      description: "Up to 40% discount on selected groceries",
      firstButton: "See Offers",
      firstLink: "/products",
      secondButton: "View Brands",
      secondLink: "/brands",
      gradient: "from-[#15803d]/90 to-[#10b981]/60",
    },
    ];
    

    const features = [
      {
        title: "Free Shipping",
        description: "On orders over 500 EGP",
        icon: <FaTruck className="text-2xl" />,
        bg: "bg-[#fef2f2]",
        color: "text-[#2b7fff]",
      },
      {
        title: "Secure Payment",
        description: "100% secure transactions",
        icon: <FaShieldHalved className="text-2xl" />,
        bg: "bg-[#ecfdf5]",
        color: "text-[#00bc7d]",
      },
      {
        title: "Easy Returns",
        description: "14-day return policy",
        icon: <FaRotateLeft className="text-2xl" />,
        bg: "bg-[#f3f4f6]",
        color: "text-[#ff6900]",
      },
      {
        title: "24/7 Support",
        description: "Dedicated support team",
        icon: <FaHeadphones className="text-2xl" />,
        bg: "bg-[#f9fafb]",
        color: "text-[#ad46ff]",
      },
    ];

  return <>
      <section className="relative h-[400px] w-full overflow-hidden rounded-lg">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={spaceBetween}
          slidesPerView={slidesPerView}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          loop
          className="hero-slider h-full w-full"
        >
          {listOfImages.map((src, index) => {
            const content = slidesContent[index % slidesContent.length];

            return (
              <SwiperSlide key={`${src}-${index}`}>
                <div className="relative flex h-full w-full items-center">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${src})` }}
                  />

                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${content.gradient}`}
                  />

                  <div className="relative z-10 w-full px-8 md:pl-20">
                    <div className="flex max-w-xl flex-col gap-4 py-8">
                      <h2 className="whitespace-pre-line text-[30px] leading-9 font-bold text-white">
                        {content.title}
                      </h2>

                      <p className="text-base font-medium text-white">
                        {content.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={content.firstLink}
                          className="rounded-lg border-2 border-white bg-white px-6 py-2 text-base font-semibold text-[#14d717] transition-colors hover:bg-green-50"
                        >
                          {content.firstButton}
                        </Link>

                        <Link
                          href={content.secondLink}
                          className="rounded-lg border-2 border-white px-6 py-2 text-base font-semibold text-white transition-colors hover:bg-white/10"
                        >
                          {content.secondButton}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        <style jsx global>{`
          .hero-slider .swiper-button-next,
          .hero-slider .swiper-button-prev {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background: white;
            color: #00c950;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            transition: transform 0.2s;
          }

          .hero-slider .swiper-button-next:hover,
          .hero-slider .swiper-button-prev:hover {
            transform: scale(1.05);
          }

          .hero-slider .swiper-button-next::after,
          .hero-slider .swiper-button-prev::after {
            font-size: 16px;
            font-weight: bold;
          }

          .hero-slider .swiper-pagination-bullet {
            width: 9px;
            height: 9px;
            background: white;
            opacity: 0.6;
          }

          .hero-slider .swiper-pagination-bullet-active {
            width: 24px;
            border-radius: 10px;
            opacity: 1;
          }
        `}</style>
      </section>

      <section className="w-full bg-[#f9fafb] py-8">
        <div className="mx-auto max-w-384 px-4 md:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.1)]"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${feature.bg} ${feature.color}`}
                >
                  {feature.icon}
                </div>

                <div>
                  <h3 className="text-sm leading-5 font-semibold text-[#1e2939]">
                    {feature.title}
                  </h3>
                  <p className="text-xs leading-4 font-medium text-[#6a7282]">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  
}
