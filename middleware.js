import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(req) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = req.nextUrl;

  if (!token) {
    const url = new URL("/api/auth/signin", req.url);
    url.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

    if (pathname.startsWith("/admin") && token.role !== "admin") {
     return NextResponse.redirect(new URL("/unauthorized", req.url));
    }

    if (pathname.startsWith("/user") && token.role !== "user") {
        return NextResponse.redirect(new URL("/unauthorized", req.url));
    }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/user/:path*", "/dashboard/:path*"],
};
