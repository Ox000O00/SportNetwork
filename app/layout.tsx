import { AuthBootstrap } from '@/components/shared/auth-bootstrap'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin', 'cyrillic']
})

export const metadata: Metadata = {
	title: 'Sport Network',
	description: 'Платформа для спортсменов'
}

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html
			lang="ru"
			suppressHydrationWarning
		>
			<body
				className={`${geistSans.className} min-h-screen bg-background font-sans antialiased`}
			>
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					<AuthBootstrap />
					<div className="relative flex min-h-screen flex-col">
						<main className="flex-1">{children}</main>
					</div>
					<Toaster richColors />
				</ThemeProvider>
			</body>
		</html>
	)
}
