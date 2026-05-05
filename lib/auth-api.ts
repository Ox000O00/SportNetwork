import { loginSchema, type LoginValues, type RegisterValues } from '@/lib/validations/auth'
import type { User } from '@/types/user'

type ApiErrorPayload = {
	detail?: string | Array<{ msg?: string }>
	error?: string
	message?: string
}

type LoginResponse = {
	user: User | null
}

type SessionResponse = {
	user: User
}

type VerifyEmailResponse = {
	verified?: boolean
	detail?: string
	message?: string
}

function getErrorMessage(payload: ApiErrorPayload | null, fallback: string) {
	if (!payload) {
		return fallback
	}

	if (Array.isArray(payload.detail)) {
		return payload.detail[0]?.msg || fallback
	}

	if (typeof payload.detail === 'string') {
		return payload.detail
	}

	return payload.error || payload.message || fallback
}

async function request<T>(input: string, init: RequestInit = {}) {
	const headers = new Headers(init.headers)

	if (init.body && !headers.has('Content-Type')) {
		headers.set('Content-Type', 'application/json')
	}

	const response = await fetch(input, {
		...init,
		credentials: 'include',
		headers
	})

	const contentType = response.headers.get('content-type')
	const payload = contentType?.includes('application/json')
		? ((await response.json()) as T & ApiErrorPayload)
		: null

	if (!response.ok) {
		throw new Error(getErrorMessage(payload, 'Ошибка запроса'))
	}

	return payload as T
}

export async function signIn(values: LoginValues) {
	const validated = loginSchema.safeParse(values)

	if (!validated.success) {
		throw new Error('Неверный формат данных')
	}

	const payload = await request<LoginResponse>('/api/auth/login', {
		method: 'POST',
		body: JSON.stringify(validated.data)
	})

	if (payload.user) {
		return payload.user
	}

	try {
		const session = await getCurrentUser()

		return session.user
	} catch {
		return null
	}
}

export async function signUp(values: RegisterValues) {
	return request<{ success: boolean }>('/api/auth/register', {
		method: 'POST',
		body: JSON.stringify(values)
	})
}

export async function getCurrentUser() {
	return request<SessionResponse>('/api/auth/me')
}

export async function signOut() {
	return request<{ success: boolean }>('/api/auth/logout', {
		method: 'POST'
	})
}

export async function verifyEmail(token: string) {
	return request<VerifyEmailResponse>(
		`/api/auth/verify-email?token=${encodeURIComponent(token)}`
	)
}
