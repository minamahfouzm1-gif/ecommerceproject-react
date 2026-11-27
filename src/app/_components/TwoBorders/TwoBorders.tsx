import Link from "next/link";
import { FaLongArrowAltRight } from "react-icons/fa";


export default function TwoBorders() {
  return (
    <>
      <div
        className=""
        style={{
          opacity: "1",
          transform: "none",
          transition:
            "opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1) 50ms, transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) 50ms",
          willChange: "opacity, transform",
        }}
      >
        <section className="mx-auto mt-20 w-full max-w-384 px-4 md:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#00bc7d] to-[#007a55] p-8">
              <span className="absolute top-0 -right-20 h-40 w-40 rounded-full bg-white/10" />
              <span className="absolute -bottom-4 -left-16 h-32 w-32 rounded-full bg-white/10" />
              <div className="relative flex flex-col gap-4 text-white">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/20 px-3 py-1">
                  <span className="text-sm leading-5 font-medium">🔥</span>
                  <span className="text-sm leading-5 font-medium">
                    Deal of the Day
                  </span>
                </span>
                <h3 className="text-2xl leading-8 font-bold md:text-[30px] md:leading-9">
                  Fresh Organic Fruits
                </h3>
                <p className="text-base leading-6 font-medium">
                  Get up to 40% off on selected organic fruits
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-2xl leading-8 font-bold md:text-[30px] md:leading-9">
                    40% OFF
                  </span>
                  <span className="text-sm leading-5 font-medium">
                    Use code: ORGANIC40
                  </span>
                </div>
                <Link
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-base leading-6 font-semibold text-[#009966] transition-transform hover:scale-[1.02]"
                  href="/products"
                >
                  Shop Now
                  <FaLongArrowAltRight className="text-2xl" />
                </Link>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-[#ff8904] to-[#ff2056] p-8">
              <span className="absolute top-0 -right-20 h-40 w-40 rounded-full bg-white/10" />
              <span className="absolute -bottom-4 -left-16 h-32 w-32 rounded-full bg-white/10" />
              <div className="relative flex flex-col gap-4 text-white">
                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/20 px-3 py-1">
                  <span className="text-sm leading-5 font-medium">✨</span>
                  <span className="text-sm leading-5 font-medium">
                    New Arrivals
                  </span>
                </span>
                <h3 className="text-2xl leading-8 font-bold md:text-[30px] md:leading-9">
                  Exotic Vegetables
                </h3>
                <p className="text-base leading-6 font-medium">
                  Discover our latest collection of premium vegetables
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-2xl leading-8 font-bold md:text-[30px] md:leading-9">
                    25% OFF
                  </span>
                  <span className="text-sm leading-5 font-medium">
                    Use code: FRESH25
                  </span>
                </div>
                <Link
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-base leading-6 font-semibold text-[#ff6900] transition-transform hover:scale-[1.02]"
                  href="/products"
                >
                  Explore Now <FaLongArrowAltRight className="text-2xl" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
