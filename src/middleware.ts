import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Create a handler from Clerk's middleware with your custom afterAuth logic.
const clerkHandler = clerkMiddleware({
  publicRoutes: ["/site", "/api/uploadthing"],
  async beforeAuth(auth, req) {
    // Place any pre-auth logic here if needed.
  },
  async afterAuth(auth, req) {
    const url = req.nextUrl;
    const searchParams = url.searchParams.toString();
    const pathWithSearchParams = `${url.pathname}${searchParams ? `?${searchParams}` : ""}`;
    const hostname = req.headers.get("host") || "";
    // Extract subdomain by splitting on your public domain setting.
    const customSubDomain = hostname
      .split(`${process.env.NEXT_PUBLIC_DOMAIN}`)[0]
      ?.replace(/\.$/, "");

    // If a subdomain was detected, rewrite the URL accordingly.
    if (customSubDomain) {
      return NextResponse.rewrite(
        new URL(`/${customSubDomain}${pathWithSearchParams}`, req.url)
      );
    }

    // Redirect from sign-in/sign-up to agency/sign-in.
    if (url.pathname === "/sign-in" || url.pathname === "/sign-up") {
      return NextResponse.redirect(new URL("/agency/sign-in", req.url));
    }

    // Rewrite agency and subaccount routes.
    if (
      url.pathname.startsWith("/agency") ||
      url.pathname.startsWith("/subaccount")
    ) {
      return NextResponse.rewrite(new URL(pathWithSearchParams, req.url));
    }

    return NextResponse.next();
  },
});

// Our combined middleware function.
export async function middleware(req) {
  const { pathname } = req.nextUrl;
  console.log("Middleware hit:", pathname);

  // If the request is for the root path, immediately redirect to /site.
  if (pathname === "/") {
    console.log("Redirecting / to /site");
    return NextResponse.redirect(new URL("/site", req.url));
  }

  // For every other route, pass the request to Clerk's middleware.
  return clerkHandler(req);
}

// Matcher covers all paths.
export const config = {
  matcher: ["/:path*"],
};
