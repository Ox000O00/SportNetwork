import { clearAuthCookies } from '@/lib/backend-api'
import { NextResponse } from 'next/server'

export async function POST() {
	return clearAuthCookies(NextResponse.json({ success: true }))
}
