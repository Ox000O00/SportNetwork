import {
	appendSetCookieHeaders,
	clearAuthCookies,
	refreshSession
} from '@/lib/backend-api'
import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

const AUTH_ROUTE_PREFIXES = ['/signin', '/signup']
const PUBLIC_ROUTE_PREFIXES = ['/landing', '/verify-email']

function matchesRoute(pathname: string, prefixes: string[]) {
	return prefixes.some(prefix => pathname.startsWith(prefix))
}

export async function proxy(request: NextRequest) {
	const pathname = request.nextUrl.pathname
	const accessToken = request.cookies.get('access_token')?.value
	const refreshToken = request.cookies.get('refresh_token')?.value

	const isAuthPage = matchesRoute(pathname, AUTH_ROUTE_PREFIXES)
	const isPublicPage =
		isAuthPage || matchesRoute(pathname, PUBLIC_ROUTE_PREFIXES)

	if (accessToken && isAuthPage) {
		return NextResponse.redirect(new URL('/', request.url))
	}

	if (accessToken) {
		return NextResponse.next()
	}

	if (refreshToken) {
		try {
			const refreshedSession = await refreshSession(refreshToken)

			if (
				refreshedSession.response.ok &&
				refreshedSession.tokens?.access_token
			) {
				const response = isAuthPage
					? NextResponse.redirect(new URL('/', request.url))
					: NextResponse.next()

				return appendSetCookieHeaders(refreshedSession.response, response)
			}
		} catch (e) {
			console.error('Proxy refresh error:', e)
		}

		if (isPublicPage) {
			return clearAuthCookies(NextResponse.next())
		}

		return clearAuthCookies(
			NextResponse.redirect(new URL('/signin', request.url))
		)
	}

	if (!isPublicPage) {
		return NextResponse.redirect(new URL('/signin', request.url))
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
}
