"use client";

import { LuHeart } from "react-icons/lu";
import { FaHeart } from "react-icons/fa";
import { useWishlist } from "@/context/WishlistContext";

export default function AddWishButton({
  classes,
  word = "",
  id,
}: {
  classes: string;
  word?: string;
  id: string;
}) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const active = isInWishlist(id);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(id);
      }}
      type="button"
      className={`${classes} ${active ? "text-red-500" : ""}`}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      title={active ? "Remove from wishlist" : "Add to wishlist"}
    >
      {active ? (
        <FaHeart className="text-xl text-red-500" aria-hidden="true" />
      ) : (
        <LuHeart className="text-xl" aria-hidden="true" />
      )}
      {word}
    </button>
  );
}
