import { getAllProducts } from "@/api/services/route.service";
import ProductCard from "@/app/_components/ProductCard/ProductCard";

export default async function FeaturedProducts() {
  const allProducts = await getAllProducts();

  return (
    <section className="mx-auto mt-28 w-full max-w-384 px-4 md:px-8">
      <div className="mb-8 flex items-center gap-3">
        <span className="h-8 w-1.5 shrink-0 rounded-full bg-linear-to-b from-[#00bc7d] to-[#007a55]" />
        <h2 className="text-[30px] leading-9 font-bold text-[#1e2939]">
          Featured Products
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4 lg:grid-cols-5">
        {allProducts?.map((product) => (
          <ProductCard
            key={product.id || product._id}
            product={product}
            titleField="description"
          />
        ))}
      </div>
    </section>
  );
}
