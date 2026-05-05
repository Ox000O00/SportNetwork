import type { User } from '@/types/user'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

type AuthState = {
	user: User | null
	isBootstrapping: boolean
	setUser: (user: User | null) => void
	clearUser: () => void
	setBootstrapping: (value: boolean) => void
}

export const useAuthStore = create<AuthState>()(
	persist(
		set => ({
			user: null,
			isBootstrapping: true,
			setUser: user => set({ user }),
			clearUser: () => set({ user: null }),
			setBootstrapping: value => set({ isBootstrapping: value })
		}),
		{
			name: 'auth-storage',
			storage: createJSONStorage(() => localStorage),
			partialize: state => ({ user: state.user })
		}
	)
)
