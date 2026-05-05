import type { User } from '@/types/user'
import { NextResponse } from 'next/server'

type HeaderBag = Headers & {
	getSetCookie?: () => string[]
}

type ApiErrorDetail = {
	msg?: string
}

export type ApiErrorPayload = {
	detail?: string | ApiErrorDetail[]
	error?: string
	message?: string
}

export type TokenPair = {
	access_token?: string
	refresh_token?: string
}

export function getApiBaseUrl() {
	const apiBaseUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL

	if (!apiBaseUrl) {
		throw new Error('API base URL is not configured')
	}

	return apiBaseUrl.replace(/\/$/, '')
}

export async function backendFetch(path: string, init: RequestInit = {}) {
	const headers = new Headers(init.headers)

	if (!headers.has('Accept')) {
		headers.set('Accept', 'application/json')
	}

	if (init.body && !headers.has('Content-Type')) {
		headers.set('Content-Type', 'application/json')
	}

	return fetch(`${getApiBaseUrl()}${path}`, {
		...init,
		cache: 'no-store',
		headers
	})
}

export async function readJson<T>(response: Response) {
	const contentType = response.headers.get('content-type')

	if (!contentType?.includes('application/json')) {
		return null
	}

	return (await response.json()) as T
}

export function getApiErrorMessage(
	payload: ApiErrorPayload | null | undefined,
	fallback: string
) {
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

export function appendSetCookieHeaders(
	source: Response,
	target: NextResponse
) {
	const headers = source.headers as HeaderBag
	const setCookies =
		typeof headers.getSetCookie === 'function'
			? headers.getSetCookie()
			: source.headers.get('set-cookie')
				? [source.headers.get('set-cookie') as string]
				: []

	for (const cookie of setCookies) {
		target.headers.append('set-cookie', cookie)
	}

	return target
}

export function clearAuthCookies(response: NextResponse) {
	response.cookies.delete('access_token')
	response.cookies.delete('refresh_token')

	return response
}

export async function fetchCurrentUser(accessToken: string) {
	const response = await backendFetch('/users/me', {
		headers: {
			Authorization: `Bearer ${accessToken}`
		}
	})

	const user = await readJson<User>(response)

	return { response, user }
}

export async function refreshSession(refreshToken: string) {
	const response = await backendFetch('/users/refresh', {
		method: 'POST',
		body: JSON.stringify({ refresh_token: refreshToken })
	})

	const tokens = await readJson<TokenPair & ApiErrorPayload>(response)

	return { response, tokens }
}
