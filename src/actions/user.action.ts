"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from './../next-auth/authOptions';


export async function getLoggedUser() {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken) {
    return { status: "error", message: "Not authenticated" };
  }

  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/users/getMe/`, // أو /api/v1/auth/verifyToken لو مفيش getMe
      {
        headers: {
          token: session.accessToken,
        },
        cache: "no-store",
      },
    );

    const data = await res.json();

    if (!res.ok) {
      return { status: "error", message: data.message || "Failed to get user" };
    }

    return { status: "success", data: data.data || data };
  } catch (error) {
    console.error(error);
    return { status: "error", message: "Something went wrong" };
  }
}


export async function updateProfile(formData: FormData) {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken) {
    return { status: "error", message: "Not authenticated" };
  }

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;

  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/users/updateMe/`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          token: session.accessToken,
        },
        body: JSON.stringify({ name, email, phone }),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      return { status: "error", message: data.message || "Update failed" };
    }

    revalidatePath("/profile");
    return { status: "success", message: "Profile updated successfully", data };
  } catch (error) {
    console.error(error);
    return { status: "error", message: "Something went wrong" };
  }
}


export async function changePassword(formData: FormData) {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken) {
    return { status: "error", message: "Not authenticated" };
  }

  const currentPassword = formData.get("currentPassword") as string;
  const password = formData.get("password") as string;
  const rePassword = formData.get("rePassword") as string;

  if (password !== rePassword) {
    return { status: "error", message: "Passwords do not match" };
  }

  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/users/changeMyPassword`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          token: session.accessToken,
        },
        body: JSON.stringify({
          currentPassword,
          password,
          rePassword,
        }),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      return {
        status: "error",
        message: data.message || "Change password failed",
      };
    }

    return { status: "success", message: "Password changed successfully" };
  } catch (error) {
    console.error(error);
    return { status: "error", message: "Something went wrong" };
  }
}
