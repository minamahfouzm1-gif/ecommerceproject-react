import {
  getAllProducts,
  getShopCategory,
  getAllBrands,
} from "@/api/services/route.service";

import ProductsClient from "./ProductsClient";

export default async function ProductsPage() {
  const [products, categories, brands] = await Promise.all([
    getAllProducts(),
    getShopCategory(),
    getAllBrands(),
  ]);

  return (
    <ProductsClient
      products={products ?? []}
      categories={categories ?? []}
      brands={brands ?? []}
    />
  );
}
