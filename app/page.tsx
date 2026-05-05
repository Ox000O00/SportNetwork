'use client'

import { Header } from '@/components/shared/header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuthStore } from '@/store/use-auth-store'
import { ArrowRight, ShieldCheck, Sparkles, Users } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Home() {
	const router = useRouter()
	const user = useAuthStore(state => state.user)
	const isBootstrapping = useAuthStore(state => state.isBootstrapping)

	useEffect(() => {
		if (!isBootstrapping && !user) {
			router.replace('/signin')
		}
	}, [isBootstrapping, router, user])

	if (isBootstrapping || !user) {
		return (
			<div className="flex min-h-screen items-center justify-center px-4">
				<Card className="w-full max-w-md">
					<CardContent className="py-10 text-center text-muted-foreground">
						Проверяем активную сессию...
					</CardContent>
				</Card>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-slate-50/50 dark:bg-transparent">
			<Header
				title={`Привет, ${user.username}`}
				description="Сессия управляется сервером, а в localStorage хранится только профиль пользователя."
			/>
			<section className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8">
				<Card className="border-primary/20 bg-gradient-to-br from-primary/10 via-background to-background">
					<CardHeader>
						<CardTitle className="flex items-center gap-2 text-2xl">
							<ShieldCheck className="h-6 w-6 text-primary" />
							Авторизация приведена к единой схеме
						</CardTitle>
					</CardHeader>
					<CardContent className="grid gap-4 text-sm text-muted-foreground md:grid-cols-3">
						<div className="rounded-xl border bg-card p-4">
							<Sparkles className="mb-3 h-5 w-5 text-primary" />
							<p>Клиент больше не пишет токены в cookies и не хранит их в localStorage.</p>
						</div>
						<div className="rounded-xl border bg-card p-4">
							<Users className="mb-3 h-5 w-5 text-primary" />
							<p>Профиль синхронизируется через единый `/api/auth/me` и общий auth store.</p>
						</div>
						<div className="rounded-xl border bg-card p-4">
							<ArrowRight className="mb-3 h-5 w-5 text-primary" />
							<p>Страницы работают через route handlers вместо лишних server actions.</p>
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Ваш профиль</CardTitle>
					</CardHeader>
					<CardContent className="grid gap-3 text-sm">
						<p>
							<span className="text-muted-foreground">Email:</span> {user.email}
						</p>
						<p>
							<span className="text-muted-foreground">Никнейм:</span> {user.username}
						</p>
						<p>
							<span className="text-muted-foreground">Пол:</span> {user.gender}
						</p>
						<p>
							<span className="text-muted-foreground">Дата рождения:</span>{' '}
							{user.date_of_birth}
						</p>
						<Button asChild className="mt-2 w-fit">
							<Link href="/landing">Открыть лендинг</Link>
						</Button>
					</CardContent>
				</Card>
			</section>
		</div>
	)
}
