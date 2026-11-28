import { NextResponse, type NextRequest } from "next/server";

const PROTECTED_PREFIXES = ["/parent", "/play", "/home", "/admin"];

// A quick first check: no login cookie → go to the login page.
// The real check (is this login valid?) happens on the server for every page and action.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isProtected = PROTECTED_PREFIXES.some((p) => path === p || path.startsWith(p + "/"));
  if (isProtected && !request.cookies.has("cc_session")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|manifest.webmanifest|icons/|assets/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
