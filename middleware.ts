import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Set to `false` to re-enable the website and restore normal routing.
 */
export const SITE_DISABLED = true;

export function middleware(request: NextRequest) {
  if (!SITE_DISABLED) {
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

  // Block all API endpoints while disabled
  if (pathname.startsWith("/api")) {
    return NextResponse.json(
      {
        success: false,
        error: "Site is temporarily disabled for maintenance.",
      },
      { status: 503 }
    );
  }

  // Rewrite all page requests to /maintenance without changing the browser URL
  if (pathname !== "/maintenance") {
    const url = request.nextUrl.clone();
    url.pathname = "/maintenance";
    return NextResponse.rewrite(url, { status: 503 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
