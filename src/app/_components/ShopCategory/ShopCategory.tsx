import { getShopCategory } from "@/api/services/route.service";

import Link from "next/link";
import { FaLongArrowAltRight } from "react-icons/fa";




export default async function ShopCategory() {

 const allShopCategory = await getShopCategory();

  return (
    <>
      <section className="mx-auto mt-10 w-full max-w-384 px-4">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 py-8">
            <span className="h-8 w-1.5 shrink-0 rounded-full bg-linear-to-b from-[#00bc7d] to-[#007a55]" />
            <h2 className="text-2xl leading-8 font-bold text-[#1e2939] md:text-[30px] md:leading-9">
              Shop By Category
            </h2>
          </div>
          <Link
            className="group flex items-center gap-2 self-end text-base leading-6 font-medium text-brand transition-colors text-green-600 hover:text-[#15803d] md:self-auto"
            href="/categories"
          >
            View All Categories
            <FaLongArrowAltRight />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
          {allShopCategory?.map((category) => (
            <div key={category._id}>
              <Link
                className="flex flex-col items-center gap-3 rounded-lg bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.1)] transition-shadow hover:shadow-lg"
                href="/category/music"
              >
                <span className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#dcfce7]">
                  <img
                    alt={category.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    src={category.image}
                  />
                </span>
                <h3 className="w-full text-center text-base leading-6 font-medium text-[#364153]">
                  {category.name}
                </h3>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
