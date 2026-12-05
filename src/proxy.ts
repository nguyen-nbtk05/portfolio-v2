import { NextResponse, type NextRequest } from "next/server";
import { localeRequestHeader } from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set(localeRequestHeader, "vi");
  return NextResponse.next({ request: { headers } });
}

export const config = { matcher: "/vi/:path*" };
