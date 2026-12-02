import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Set to `false` to re-enable the website and restore normal routing.
 */
export const SITE_CLOSED = true;

export function middleware(request: NextRequest) {
  if (!SITE_CLOSED) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Allow Next.js static assets and icons
  if (
    pathname.startsWith("/_next") ||
    pathname === "/favicon.ico" ||
    pathname === "/icon.svg"
  ) {
    return NextResponse.next();
  }

  // Block all API endpoints while the site is closed
  if (pathname.startsWith("/api")) {
    return NextResponse.json(
      {
        success: false,
        error: "This website is closed.",
      },
      { status: 503 }
    );
  }

  // Rewrite all page requests to /closed without changing the browser URL
  if (pathname !== "/closed") {
    const url = request.nextUrl.clone();
    url.pathname = "/closed";
    return NextResponse.rewrite(url, { status: 503 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
