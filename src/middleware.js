import conf from "@/conf/conf";
import { NextResponse } from "next/server";

const JWT_COOKIE_NAME = "a_jwt";
const VERIFY_TIMEOUT_MS = 4000;

function isJwtStructurallyValid(token) {
  if (!token) return false;
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return false;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    const payload = JSON.parse(atob(padded));
    if (typeof payload.exp !== "number") return false;
    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

async function verifyJwtWithAppwrite(token) {
  const endpoint = `${conf.appwriteUrl.replace(/\/$/, "")}/account`;
  let lastError = null;

  for (let attempt = 0; attempt < 2; attempt++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), VERIFY_TIMEOUT_MS);

    try {
      const response = await fetch(endpoint, {
        method: "GET",
        headers: {
          "content-type": "application/json",
          "X-Appwrite-Project": conf.appwriteProjectId,
          "X-Appwrite-JWT": token,
        },
        cache: "no-store",
        signal: controller.signal,
      });

      if (response.ok) {
        return { valid: true };
      }
      if (response.status === 401 || response.status === 403) {
        return { valid: false, expiredOrInvalid: true };
      }
      lastError = new Error(`Appwrite returned status ${response.status}`);
    } catch (error) {
      lastError = error;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  console.error("Middleware JWT verification failed:", lastError);
  return { valid: false, expiredOrInvalid: false };
}

function redirectToLogin(request, clearCookie = false) {
  const loginUrl = new URL("/admin/login", request.url);
  const target = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  if (target.startsWith("/admin/dashboard")) {
    loginUrl.searchParams.set("next", target);
  }
  const response = NextResponse.redirect(loginUrl);
  if (clearCookie) {
    response.cookies.delete(JWT_COOKIE_NAME);
  }
  return response;
}

export async function middleware(request) {
  const token = request.cookies.get(JWT_COOKIE_NAME)?.value;

  if (!isJwtStructurallyValid(token)) {
    return redirectToLogin(request, Boolean(token));
  }

  const result = await verifyJwtWithAppwrite(token);
  if (!result.valid) {
    return redirectToLogin(request, result.expiredOrInvalid);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/dashboard/:path*"],
};
