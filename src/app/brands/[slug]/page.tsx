import { notFound } from "next/navigation";
import type { ProductType, BrandType } from "@/api/types/product.type";

import BrandProductsClient from "./BrandProductsClient";

const BASE_URL = "https://ecommerce.routemisr.com/api/v1";

interface BrandsResponse {
  data: BrandType[];
}

interface ProductsResponse {
  data: ProductType[];
}

async function getBrand(slug: string): Promise<BrandType | null> {
  try {
    const response = await fetch(`${BASE_URL}/brands`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch brands: ${response.status}`);
    }

    const result: BrandsResponse = await response.json();

    const brand = result.data?.find(
      (item) => item.slug?.toLowerCase() === slug.toLowerCase(),
    );

    console.log("Requested slug:", slug);
    console.log("Found brand:", brand);

    return brand ?? null;
  } catch (error) {
    console.error("Get brand error:", error);
    return null;
  }
}

async function getProducts(brandId: string): Promise<ProductType[]> {
  try {
    const response = await fetch(
      `${BASE_URL}/products?brand=${brandId}&limit=100`,
      { cache: "no-store" },
    );

    if (!response.ok) return [];

    const result: ProductsResponse = await response.json();

    return result.data ?? [];
  } catch {
    return [];
  }
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BrandProductsPage({ params }: PageProps) {
  const { slug } = await params;

  const brand = await getBrand(slug);

  if (!brand) notFound();

  const products = await getProducts(brand._id);

  return (
    <BrandProductsClient
      products={products}
      brandName={brand.name}
      brandImage={brand.image}
    />
  );
}
