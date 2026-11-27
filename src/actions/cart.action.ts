"use server";

import { getMyToken } from "@/utilities";

const BASE_URL_V2 = "https://ecommerce.routemisr.com/api/v2";
const BASE_URL_V1 = "https://ecommerce.routemisr.com/api/v1";

// ========== Cart ==========
export async function AddToCart(productId: string, count: number = 1) {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please sign in first" };

  const res = await fetch(`${BASE_URL_V2}/cart`, {
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ productId, count }),
    cache: "no-store",
  });

  return await res.json();
}

export async function GetCart() {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please sign in first" };

  const res = await fetch(`${BASE_URL_V2}/cart`, {
    headers: { token },
    cache: "no-store",
  });

  return await res.json();
}

export async function UpdateCart(productId: string, count: number) {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please sign in first" };

  const res = await fetch(`${BASE_URL_V2}/cart/${productId}`, {
    method: "PUT",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ count }),
    cache: "no-store",
  });

  return await res.json();
}

export async function RemoveCartItem(productId: string) {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please sign in first" };

  const res = await fetch(`${BASE_URL_V2}/cart/${productId}`, {
    method: "DELETE",
    headers: { token },
    cache: "no-store",
  });

  return await res.json();
}

export async function ClearCart() {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please sign in first" };

  const res = await fetch(`${BASE_URL_V2}/cart`, {
    method: "DELETE",
    headers: { token },
    cache: "no-store",
  });

  return await res.json();
}

// ========== Coupon ==========
export async function ApplyCoupon(couponName: string) {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please sign in first" };

  const res = await fetch(`${BASE_URL_V2}/cart/applyCoupon`, {
    method: "PUT",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ couponName }),
    cache: "no-store",
  });

  return await res.json();
}

// ========== Orders ==========
export async function CreateCashOrder(
  cartId: string,
  shippingAddress: {
    details: string;
    phone: string;
    city: string;
    postalCode?: string;
  },
) {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please sign in first" };

  const res = await fetch(`${BASE_URL_V2}/orders/${cartId}`, {
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ shippingAddress }),
    cache: "no-store",
  });

  return await res.json();
}

export async function CreateCheckoutSession(
  cartId: string,
  shippingAddress: {
    details: string;
    phone: string;
    city: string;
    postalCode?: string;
  },
) {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please sign in first" };

  const redirectUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const res = await fetch(
    `${BASE_URL_V1}/orders/checkout-session/${cartId}?url=${redirectUrl}`,
    {
      method: "POST",
      headers: {
        token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ shippingAddress }),
      cache: "no-store",
    },
  );

  return await res.json();
}

// في cart.action.ts أو orders.action.ts

export async function GetUserOrders() {
  const token = await getMyToken();
  if (!token) {
    return { status: "fail", message: "Please sign in first" };
  }

  try {
    // فك الـ token
    const base64Payload = token.split(".")[1];
    const payload = JSON.parse(
      Buffer.from(base64Payload, "base64").toString("utf-8"),
    );

    console.log("Token payload:", payload); // ← شوف ده في الـ terminal

    const userId = payload.id || payload._id || payload.sub;

    if (!userId) {
      return {
        status: "fail",
        message: "User ID not found in token",
        payload,
      };
    }

    console.log("User ID:", userId);

    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
      {
        headers: { token },
        cache: "no-store",
      },
    );

    const data = await res.json();
    console.log("Orders API response:", data); // ← شوف ده كمان

    return data;
  } catch (error: any) {
    console.error("GetUserOrders error:", error);
    return {
      status: "fail",
      message: error?.message || "Failed to fetch orders",
    };
  }
}