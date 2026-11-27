"use server";

import { getMyToken } from "@/utilities";

const BASE_URL = "https://ecommerce.routemisr.com/api/v1";

export async function GetWishlist() {
  const token = await getMyToken();

  if (!token) {
    return { status: "fail", message: "Please sign in first" };
  }

  const res = await fetch(`${BASE_URL}/wishlist`, {
    headers: { token },
    cache: "no-store",
  });

  return await res.json();
}

export async function AddToWishlist(productId: string) {
  const token = await getMyToken();

  if (!token) {
    return { status: "fail", message: "Please sign in first" };
  }

  const res = await fetch(`${BASE_URL}/wishlist`, {
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ productId }),
    cache: "no-store",
  });

  return await res.json();
}

export async function RemoveFromWishlist(productId: string) {
  const token = await getMyToken();

  if (!token) {
    return { status: "fail", message: "Please sign in first" };
  }

  const res = await fetch(`${BASE_URL}/wishlist/${productId}`, {
    method: "DELETE",
    headers: { token },
    cache: "no-store",
  });

  return await res.json();
}
