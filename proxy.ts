import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

const ADMIN_PREFIXES = ["/don-hang", "/san-pham", "/khach-hang", "/cham-soc", "/bao-cao"];
const AUTH_PAGES = ["/dang-nhap", "/dang-ky"];

export default async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const session = await verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);

  if (AUTH_PAGES.includes(pathname)) {
    if (session) return NextResponse.redirect(new URL("/", req.url));
    return NextResponse.next();
  }

  const isAdminArea = pathname === "/" || ADMIN_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (!isAdminArea) return NextResponse.next();

  if (!session) {
    const url = new URL("/dang-nhap", req.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  if (pathname.startsWith("/bao-cao") && session.role !== "admin") {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|ico|webp|txt|xml)$).*)"],
};
