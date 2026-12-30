import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { PITCH_COOKIE, hasAccess } from "@/lib/pitch-access";

/** Every address leads to /pitch, and /pitch asks for the access code (page at /pitch/access). */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (pathname !== "/pitch" && !pathname.startsWith("/pitch/")) {
    return NextResponse.redirect(new URL("/pitch", request.url));
  }
  if (pathname.startsWith("/pitch/access") || hasAccess(request.cookies.get(PITCH_COOKIE)?.value)) {
    return NextResponse.next();
  }
  const url = new URL("/pitch/access", request.url);
  url.searchParams.set("next", pathname + search);
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals and static files.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|ico|txt)$).*)"],
};
