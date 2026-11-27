"use server";

import { mySchemaType } from "@/schemas/auth.schema";
import { getServerSession } from "next-auth";
import { authOptions } from "@/next-auth/authOptions"; // عدّل المسار لو مختلف
import { revalidatePath } from "next/cache";

// ========== Update Profile ==========
export async function updateUserProfile(data: {
  name: string;
  email: string;
  phone: string;
}) {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken) {
    return { success: false, message: "Not authenticated" };
  }

  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/users/updateMe/`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          token: session.accessToken as string,
        },
        body: JSON.stringify(data),
      },
    );

    const result = await res.json();

    if (!res.ok) {
      return { success: false, message: result.message || "Update failed" };
    }

    revalidatePath("/profile");
    return {
      success: true,
      message: "Profile updated successfully",
      data: result,
    };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Something went wrong" };
  }
}

// ========== Change Password ==========
export async function changeUserPassword(data: {
  currentPassword: string;
  password: string;
  rePassword: string;
}) {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken) {
    return { success: false, message: "Not authenticated" };
  }

  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          token: session.accessToken as string,
        },
        body: JSON.stringify(data),
      },
    );

    const result = await res.json();

    if (!res.ok) {
      return {
        success: false,
        message: result.message || "Change password failed",
      };
    }

    return {
      success: true,
      message: result.message || "Password changed successfully",
      token: result.token,
    };
  } catch (error) {
    console.error(error);
    return { success: false, message: "Something went wrong" };
  }
}


export async function userSignUp(data: mySchemaType) {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/auth/signup`,
      {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "content-type": "application/json" },
      },
    );
  const result = await res.json();
  console.log(result);
    return res.ok;
}

