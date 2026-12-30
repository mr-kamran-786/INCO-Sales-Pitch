import { NextResponse } from "next/server";
import { PITCH_COOKIE, accessCode, accessToken, safeEqual, safeNext } from "@/lib/pitch-access";

/** POST /pitch/access/verify — checks the shared pitch access code and sets an httpOnly cookie. */
export async function POST(request: Request) {
  const form = await request.formData();
  const submitted = String(form.get("code") ?? "").slice(0, 100);
  const next = safeNext(String(form.get("next") ?? ""));
  const code = accessCode();

  if (!code) return NextResponse.redirect(new URL("/pitch", request.url), 303);

  if (!safeEqual(accessToken(submitted), accessToken(code))) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    const back = new URL("/pitch/access", request.url);
    back.searchParams.set("error", "1");
    back.searchParams.set("next", next);
    return NextResponse.redirect(back, 303);
  }

  const res = NextResponse.redirect(new URL(next, request.url), 303);
  res.cookies.set(PITCH_COOKIE, accessToken(code), {
    httpOnly: true,
    secure: new URL(request.url).protocol === "https:",
    sameSite: "lax",
    path: "/pitch",
    maxAge: 60 * 60 * 24 * 14,
  });
  return res;
}
