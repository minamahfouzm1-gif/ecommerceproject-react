"use client";

import { AddToCart } from "@/actions/cart.action";
import { FaShoppingCart } from "react-icons/fa";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";


export default function AddButton({
  classes,
  word,
  id,
  count=1,
}: {
  classes: string;
  word: string;
    id: string;
    count?: number;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function AddProductToCart() {
    try {
      setLoading(true);

      const res = await AddToCart(id , count);

      if (res.status === "success") {
        toast.success(res.message);
        window.dispatchEvent(new Event("cartUpdated"));
        router.refresh();
      } else {
        toast.error(res.message || "Failed to add product");
      }
    } catch (error) {
      console.error(error);
      toast.error("Please sign in first or try again");
    } finally {
      setLoading(false);
    }
  }
 

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        AddProductToCart();
      }}
      type="button"
      disabled={loading}
      className={`${classes} disabled:opacity-50`}
    >
      <FaShoppingCart className="text-1xl" aria-hidden="true" />
      {loading ? "Adding..." : word}
    </button>
    
  );
}
