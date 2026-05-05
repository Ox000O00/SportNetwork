'use client'

import { getCurrentUser } from '@/lib/auth-api'
import { useAuthStore } from '@/store/use-auth-store'
import { useEffect, useRef } from 'react'

export function AuthBootstrap() {
	const hasStarted = useRef(false)
	const setUser = useAuthStore(state => state.setUser)
	const clearUser = useAuthStore(state => state.clearUser)
	const setBootstrapping = useAuthStore(state => state.setBootstrapping)

	useEffect(() => {
		if (hasStarted.current) {
			return
		}

		hasStarted.current = true
		let isMounted = true

		setBootstrapping(true)

		void getCurrentUser()
			.then(result => {
				if (!isMounted) {
					return
				}

				setUser(result.user)
			})
			.catch(() => {
				if (!isMounted) {
					return
				}

				clearUser()
			})
			.finally(() => {
				if (!isMounted) {
					return
				}

				setBootstrapping(false)
			})

		return () => {
			isMounted = false
		}
	}, [clearUser, setBootstrapping, setUser])

	return null
}
