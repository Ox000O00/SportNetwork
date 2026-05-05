import {
	backendFetch,
	getApiErrorMessage,
	readJson,
	type ApiErrorPayload
} from '@/lib/backend-api'
import { registerSchema } from '@/lib/validations/auth'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
	try {
		const body = await request.json().catch(() => null)

		if (!body) {
			return NextResponse.json(
				{ error: 'Неверные данные' },
				{ status: 400 }
			)
		}

		const validated = registerSchema.safeParse(body)

		if (!validated.success) {
			return NextResponse.json(
				{ error: 'Неверные данные' },
				{ status: 400 }
			)
		}

		const { email, username, password, gender, birthDate } = validated.data

		const registerResponse = await backendFetch('/users/register', {
			method: 'POST',
			body: JSON.stringify({
				email,
				username,
				password,
				gender,
				date_of_birth: birthDate
			})
		})

		const payload = await readJson<ApiErrorPayload>(registerResponse)

		if (!registerResponse.ok) {
			return NextResponse.json(
				{ error: getApiErrorMessage(payload, 'Ошибка регистрации') },
				{ status: registerResponse.status }
			)
		}

		return NextResponse.json({ success: true })
	} catch (error) {
		console.error('Register route failed:', error)

		return NextResponse.json(
			{ error: 'Сервер регистрации недоступен' },
			{ status: 500 }
		)
	}
}
