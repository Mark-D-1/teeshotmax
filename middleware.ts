import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PRIVATE = [
  "/web/play",
  "/web/checkout",
  "/web/my-swings",
  "/web/my-wins",
  "/web/shot-result",
  "/web/coaching",
  "/m/play",
  "/m/checkout",
  "/m/my-swings",
  "/m/my-wins",
  "/m/shot-result",
  "/m/coaching",
];

function isPrivate(path: string) {
  return PRIVATE.some((p) => path === p || path.startsWith(p + "/"));
}

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  if (!isPrivate(path)) return NextResponse.next();
  if (req.cookies.get("teeshot_authed")?.value === "1") {
    return NextResponse.next();
  }
  const url = req.nextUrl.clone();
  url.pathname = path.startsWith("/m") ? "/m/login" : "/web/login";
  url.searchParams.set("next", path);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    "/web/play",
    "/web/checkout",
    "/web/my-swings",
    "/web/my-wins",
    "/web/shot-result",
    "/web/coaching",
    "/m/play",
    "/m/checkout",
    "/m/my-swings",
    "/m/my-wins",
    "/m/shot-result",
    "/m/coaching",
  ],
};