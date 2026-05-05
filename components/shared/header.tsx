'use client'

import { ThemeToggle } from '@/components/shared/theme-toggle'
import { Button } from '@/components/ui/button'
import { signOut } from '@/lib/auth-api'
import { useAuthStore } from '@/store/use-auth-store'
import { LogOut, UserRound } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { startTransition, useState } from 'react'

type HeaderProps = {
	title: string
	description: string
}

export function Header({ title, description }: HeaderProps) {
	const router = useRouter()
	const [isPending, setIsPending] = useState(false)
	const user = useAuthStore(state => state.user)
	const clearUser = useAuthStore(state => state.clearUser)

	async function handleLogout() {
		setIsPending(true)

		try {
			await signOut()
			clearUser()
			startTransition(() => {
				router.replace('/signin')
				router.refresh()
			})
		} finally {
			setIsPending(false)
		}
	}

	return (
		<header className="border-b bg-background/80 backdrop-blur">
			<div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4">
				<div>
					<p className="text-sm font-medium text-primary">Sport Network</p>
					<h1 className="text-2xl font-bold tracking-tight">{title}</h1>
					<p className="text-sm text-muted-foreground">{description}</p>
				</div>
				<div className="flex items-center gap-3">
					<div className="hidden items-center gap-2 rounded-full border bg-card px-3 py-2 text-sm md:flex">
						<UserRound className="h-4 w-4 text-muted-foreground" />
						<span>{user?.username ?? user?.email ?? 'Профиль'}</span>
					</div>
					<ThemeToggle />
					<Button
						variant="outline"
						onClick={handleLogout}
						disabled={isPending}
					>
						<LogOut className="mr-2 h-4 w-4" />
						{isPending ? 'Выходим...' : 'Выйти'}
					</Button>
				</div>
			</div>
		</header>
	)
}
