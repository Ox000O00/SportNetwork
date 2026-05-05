import {
	backendFetch,
	getApiErrorMessage,
	readJson,
	type ApiErrorPayload
} from '@/lib/backend-api'
import { NextResponse } from 'next/server'

type VerifyEmailPayload = ApiErrorPayload & {
	verified?: boolean
}

export async function GET(request: Request) {
	try {
		const { searchParams } = new URL(request.url)
		const token = searchParams.get('token')

		if (!token) {
			return NextResponse.json({ error: 'Токен не указан' }, { status: 400 })
		}

		const verifyResponse = await backendFetch(
			`/users/verify-email?token=${encodeURIComponent(token)}`
		)

		const payload = await readJson<VerifyEmailPayload>(verifyResponse)

		if (!verifyResponse.ok) {
			return NextResponse.json(
				{ error: getApiErrorMessage(payload, 'Ссылка недействительна') },
				{ status: verifyResponse.status }
			)
		}

		return NextResponse.json(payload ?? { verified: false })
	} catch (error) {
		console.error('Verify email route failed:', error)

		return NextResponse.json(
			{ error: 'Не удалось подтвердить почту' },
			{ status: 500 }
		)
	}
}
