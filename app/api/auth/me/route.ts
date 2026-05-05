import {
	appendSetCookieHeaders,
	clearAuthCookies,
	fetchCurrentUser,
	getApiErrorMessage,
	refreshSession
} from '@/lib/backend-api'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
	try {
		const cookieStore = await cookies()
		const accessToken = cookieStore.get('access_token')?.value
		const refreshToken = cookieStore.get('refresh_token')?.value

		if (accessToken) {
			const currentUser = await fetchCurrentUser(accessToken)

			if (currentUser.response.ok && currentUser.user) {
				return NextResponse.json({ user: currentUser.user })
			}
		}

		if (!refreshToken) {
			return clearAuthCookies(
				NextResponse.json({ error: 'Пользователь не авторизован' }, { status: 401 })
			)
		}

		const refreshedSession = await refreshSession(refreshToken)

		if (!refreshedSession.response.ok || !refreshedSession.tokens?.access_token) {
			return clearAuthCookies(
				NextResponse.json(
					{
						error: getApiErrorMessage(
							refreshedSession.tokens,
							'Сессия истекла'
						)
					},
					{ status: 401 }
				)
			)
		}

		const currentUser = await fetchCurrentUser(refreshedSession.tokens.access_token)

		if (!currentUser.response.ok || !currentUser.user) {
			return clearAuthCookies(
				NextResponse.json(
					{ error: 'Не удалось получить текущего пользователя' },
					{ status: 401 }
				)
			)
		}

		const response = NextResponse.json({ user: currentUser.user })

		return appendSetCookieHeaders(refreshedSession.response, response)
	} catch (error) {
		console.error('Current user route failed:', error)

		return clearAuthCookies(
			NextResponse.json(
				{ error: 'Не удалось восстановить сессию' },
				{ status: 500 }
			)
		)
	}
}
