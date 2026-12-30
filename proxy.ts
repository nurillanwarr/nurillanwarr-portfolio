import createMiddleware from "next-intl/middleware"
import { routing } from "./i18n/routing"

/**
 * Proxy Internasionalisasi (next-intl) — konvensi Next.js 16 pengganti middleware.ts.
 * Menangani negosiasi locale ('en', 'id', default 'en') dan prefix URL.
 */
export default createMiddleware(routing)

export const config = {
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)"],
}
