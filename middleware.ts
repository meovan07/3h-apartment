import createMiddleware from 'next-intl/middleware'
import { NextResponse, type NextRequest } from 'next/server'
import { routing } from './src/i18n/routing'

const intlMiddleware = createMiddleware(routing)

// Link-preview crawlers (Facebook, Zalo, Messenger, X, ...) often refuse to
// follow the 307 from "/" to "/vi", so the shared link shows no title or image.
// Serve the default-locale page to them directly instead of redirecting.
const PREVIEW_BOT =
  /facebookexternalhit|facebot|meta-externalagent|zalo|twitterbot|slackbot|telegrambot|whatsapp|linkedinbot|discordbot|skypeuripreview|pinterest/i

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (pathname === '/' && PREVIEW_BOT.test(req.headers.get('user-agent') ?? '')) {
    const url = req.nextUrl.clone()
    url.pathname = `/${routing.defaultLocale}`
    return NextResponse.rewrite(url)
  }
  return intlMiddleware(req)
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
