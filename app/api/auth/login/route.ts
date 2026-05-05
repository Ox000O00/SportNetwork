import {
	appendSetCookieHeaders,
	backendFetch,
	fetchCurrentUser,
	getApiErrorMessage,
	readJson,
	type ApiErrorPayload,
	type TokenPair
} from '@/lib/backend-api'
import { loginSchema } from '@/lib/validations/auth'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
	try {
		const body = await request.json().catch(() => null)

		if (!body) {
			return NextResponse.json(
				{ error: 'Неверный формат данных' },
				{ status: 400 }
			)
		}

		const validated = loginSchema.safeParse(body)

		if (!validated.success) {
			return NextResponse.json(
				{ error: 'Неверный формат данных' },
				{ status: 400 }
			)
		}

		const loginResponse = await backendFetch('/users/login', {
			method: 'POST',
			body: JSON.stringify(validated.data)
		})

		const loginPayload = await readJson<TokenPair & ApiErrorPayload>(loginResponse)

		if (!loginResponse.ok) {
			return NextResponse.json(
				{ error: getApiErrorMessage(loginPayload, 'Ошибка авторизации') },
				{ status: loginResponse.status }
			)
		}

		let user = null

		if (loginPayload?.access_token) {
			const currentUser = await fetchCurrentUser(loginPayload.access_token)

			if (currentUser.response.ok && currentUser.user) {
				user = currentUser.user
			}
		}

		const response = NextResponse.json({ user })

		return appendSetCookieHeaders(loginResponse, response)
	} catch (error) {
		console.error('Login route failed:', error)

		return NextResponse.json(
			{ error: 'Сервер авторизации недоступен' },
			{ status: 500 }
		)
	}
}
