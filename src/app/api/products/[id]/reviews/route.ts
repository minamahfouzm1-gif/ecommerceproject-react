import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const API_URL = "https://ecommerce.routemisr.com/api/v1";

interface RouteContext {
  params: Promise<{ id: string }>;
}

async function getUserAccessToken(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const accessToken = token?.routeToken ?? token?.accessToken;

  return typeof accessToken === "string" ? accessToken : null;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    const accessToken = await getUserAccessToken(request);

    const response = await fetch(`${API_URL}/products/${id}/reviews`, {
      method: "GET",
      cache: "no-store",
    });

    const result = await response.json();

    return NextResponse.json(
      {
        ...result,
        isAuthenticated: Boolean(accessToken),
      },
      {
        status: response.status,
      },
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Failed to load product reviews.",
        isAuthenticated: false,
      },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  try {
    const accessToken = await getUserAccessToken(request);

    if (!accessToken) {
      return NextResponse.json(
        {
          success: false,
          message: "Please sign in to write a review.",
        },
        { status: 401 },
      );
    }

    const { id } = await params;
    const body = await request.json();

    const review = typeof body.review === "string" ? body.review.trim() : "";
    const rating = Number(body.rating);

    if (!review) {
      return NextResponse.json(
        {
          success: false,
          message: "Review text is required.",
        },
        { status: 400 },
      );
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        {
          success: false,
          message: "Rating must be between 1 and 5.",
        },
        { status: 400 },
      );
    }

    const response = await fetch(`${API_URL}/products/${id}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: accessToken,
      },
      body: JSON.stringify({
        review,
        rating,
      }),
      cache: "no-store",
    });

    const result = await response.json();

    return NextResponse.json(result, {
      status: response.status,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while submitting your review.",
      },
      { status: 500 },
    );
  }
}
