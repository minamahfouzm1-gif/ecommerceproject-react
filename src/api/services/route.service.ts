import type {
  ProductType,
  CategoryType,
  BrandType,
} from "../types/product.type";

const API_URL = "https://ecommerce.routemisr.com/api/v1";

async function getAllPages<T>(
  endpoint: string,
  params: Record<string, string> = {},
): Promise<T[]> {
  try {
    const limit = 40;

    const fetchPage = async (page: number) => {
      const searchParams = new URLSearchParams({
        ...params,
        limit: String(limit),
        page: String(page),
      });

      const response = await fetch(
        `${API_URL}${endpoint}?${searchParams.toString()}`,
        { cache: "no-store" },
      );

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      return response.json();
    };

    const firstData = await fetchPage(1);
    const firstPage: T[] = firstData.data ?? [];

    const numberOfPages = Math.max(
      1,
      Number(firstData.metadata?.numberOfPages ?? 1),
    );

    if (numberOfPages === 1) return firstPage;

    const remainingPages = await Promise.all(
      Array.from({ length: numberOfPages - 1 }, async (_, index) => {
        const result = await fetchPage(index + 2);
        return (result.data ?? []) as T[];
      }),
    );

    return [...firstPage, ...remainingPages.flat()];
  } catch (error) {
    console.error(`Failed to fetch ${endpoint}:`, error);
    return [];
  }
}

export async function getAllProducts(): Promise<ProductType[]> {
  return getAllPages<ProductType>("/products");
}

export async function getProductsByCategory(
  categoryId: string,
): Promise<ProductType[]> {
  return getAllPages<ProductType>("/products", {
    "category[in]": categoryId,
  });
}

export async function getShopCategory(): Promise<CategoryType[]> {
  return getAllPages<CategoryType>("/categories");
}

export async function getAllBrands(): Promise<BrandType[]> {
  return getAllPages<BrandType>("/brands");
}


