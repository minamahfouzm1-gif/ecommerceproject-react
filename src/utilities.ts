import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getMyToken() {
  const cookieStore = await cookies();

  const myToken =
    cookieStore.get("next-auth.session-token")?.value ??
    cookieStore.get("__Secure-next-auth.session-token")?.value;

  if (!myToken) return null;

  const decoded = await decode({
    token: myToken,
    secret: process.env.NEXTAUTH_SECRET!,
  });
  console.log("COOKIE EXISTS:", !!myToken);
  console.log("JWT DECODED:", !!decoded);
  console.log("ACCESS TOKEN EXISTS:", !!decoded?.accessToken);
  console.log("ROUTE TOKEN EXISTS:", !!decoded?.routeToken);

  return (decoded?.accessToken as string | null) ?? null;
}
