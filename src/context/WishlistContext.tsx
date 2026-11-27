"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useCallback,
} from "react";

import {
  GetWishlist,
  AddToWishlist,
  RemoveFromWishlist,
} from "@/actions/wishlist.action";

import toast from "react-hot-toast";
import type { ProductType } from "@/api/types/product.type";

type WishlistContextType = {
  wishlistProducts: string[];
  wishlistItems: ProductType[];
  wishlistCount: number;
  isInWishlist: (productId: string) => boolean;
  toggleWishlist: (productId: string) => Promise<void>;
  refreshWishlist: () => Promise<void>;
  loading: boolean;
};

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined,
);

export default function WishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [wishlistProducts, setWishlistProducts] = useState<string[]>([]);
  const [wishlistItems, setWishlistItems] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(false);

  const refreshWishlist = useCallback(async () => {
    try {
      const res = await GetWishlist();

      if (res.status === "success") {
        // API may return data as array directly or nested
        const products: ProductType[] = Array.isArray(res.data)
          ? res.data
          : res.data?.data || [];

        setWishlistItems(products);
        setWishlistProducts(
          products
            .map((item) => item.id || item._id || "")
            .filter(Boolean),
        );
      } else {
        setWishlistItems([]);
        setWishlistProducts([]);
      }
    } catch (error) {
      console.error("Wishlist error:", error);
      setWishlistItems([]);
      setWishlistProducts([]);
    }
  }, []);

  useEffect(() => {
    refreshWishlist();

    const handler = () => {
      refreshWishlist();
    };
    window.addEventListener("wishUpdated", handler);
    return () => window.removeEventListener("wishUpdated", handler);
  }, [refreshWishlist]);

  function isInWishlist(productId: string) {
    return wishlistProducts.includes(productId);
  }

  async function toggleWishlist(productId: string) {
    if (loading) return;

    try {
      setLoading(true);

      const exists = isInWishlist(productId);

      const res = exists
        ? await RemoveFromWishlist(productId)
        : await AddToWishlist(productId);

      if (res.status === "success") {
        await refreshWishlist();
        window.dispatchEvent(new Event("wishUpdated"));
        toast.success(exists ? "Removed from wishlist" : "Added to wishlist");
      } else {
        toast.error(res.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      toast.error("Please sign in first or try again");
    } finally {
      setLoading(false);
    }
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlistProducts,
        wishlistItems,
        wishlistCount: wishlistProducts.length,
        isInWishlist,
        toggleWishlist,
        refreshWishlist,
        loading,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider");
  }

  return context;
}
