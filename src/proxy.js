import { NextResponse } from "next/server";

// Static demo auth guard. Everything except the home page and login pages
// requires a valid session cookie.
const AUTH_COOKIE = "fintech_auth";

function isPublicPath(pathname) {
  return (
    pathname === "/" ||
    pathname === "/apply" ||
    pathname === "/login" ||
    pathname.startsWith("/login/")
  );
}

export function proxy(request) {
  const { pathname } = request.nextUrl;

  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  if (!request.cookies.has(AUTH_COOKIE)) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Exclude static assets, image optimization, and the favicon from the guard.
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff|woff2|ttf|eot|json|mp4|webm)$).*)",
  ],
};
