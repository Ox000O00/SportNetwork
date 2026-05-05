import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Calendar,
    Filter,
    MapPin,
    MessageSquare,
    Trophy,
    Users,
} from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            {/* --- HERO SECTION --- */}
            <section className="relative py-20 px-6 flex flex-col items-center text-center overflow-hidden">
                {/* Декоративное свечение на фоне */}
                <div className="absolute top-0 -z-10 h-full w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />

                <Badge
                    variant="outline"
                    className="mb-4 border-primary text-primary"
                >
                    Beta: Sport Network
                </Badge>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
                    Твой спорт.{" "}
                    <span className="text-primary">Твоя команда.</span>
                </h1>
                <p className="max-w-[700px] text-muted-foreground text-lg md:text-xl mb-10">
                    Единая платформа для поиска спортивных мероприятий. Создавай
                    свои матчи, находи напарников и общайся в реальном времени.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                        asChild
                        size="lg"
                        className="rounded-full px-8 font-semibold"
                    >
                        <Link href="/signin">Войти в платформу</Link>
                    </Button>
                    <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="rounded-full px-8 font-semibold"
                    >
                        <Link href="/signup">Создать аккаунт</Link>
                    </Button>
                </div>

                {/* Заглушка под основной интерфейс или дашборд */}
                <div className="mt-16 w-full max-w-5xl border rounded-xl bg-card shadow-2xl overflow-hidden aspect-video relative">
                    <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
                        <div className="flex flex-col items-center gap-3">
                            <Calendar className="w-12 h-12 text-muted-foreground/40" />
                            <span className="text-muted-foreground italic text-sm">
                                Скриншот интерфейса карты и списка событий
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- FEATURES (BENTO GRID) --- */}
            <section className="py-24 px-6 max-w-6xl mx-auto w-full">
                <div className="flex flex-col items-center mb-16">
                    <h2 className="text-3xl font-bold text-center mb-4">
                        Все для комфортной игры
                    </h2>
                    <div className="h-1 w-20 bg-primary rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Карта */}
                    <Card className="md:col-span-2 overflow-hidden group border-border/50">
                        <CardHeader>
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                <MapPin className="text-primary" />
                            </div>
                            <CardTitle>Интерактивная карта</CardTitle>
                            <CardDescription>
                                Находи площадки рядом с домом. Фильтруй по виду
                                спорта, покрытию и наличию освещения.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="h-48 bg-muted/30 relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-xs text-muted-foreground uppercase tracking-widest">
                                    [ Визуализация карты площадок ]
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Гибкие фильтры */}
                    <Card className="flex flex-col justify-between border-border/50">
                        <CardHeader>
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                <Filter className="text-primary" />
                            </div>
                            <CardTitle>Умный поиск</CardTitle>
                            <CardDescription>
                                Настраивай поиск под себя: по уровню игроков,
                                времени или конкретному виду спорта.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                <Badge variant="secondary">Баскетбол</Badge>
                                <Badge variant="secondary">Новичок</Badge>
                                <Badge variant="secondary">Сегодня</Badge>
                                <Badge variant="secondary">Бесплатно</Badge>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Чаты */}
                    <Card className="border-border/50">
                        <CardHeader>
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                <MessageSquare className="text-primary" />
                            </div>
                            <CardTitle>Чаты событий</CardTitle>
                            <CardDescription>
                                Обсуждай детали встречи, количество игроков и
                                инвентарь прямо в чате мероприятия.
                            </CardDescription>
                        </CardHeader>
                    </Card>

                    {/* Профиль и достижения */}
                    <Card className="md:col-span-2 border-border/50 overflow-hidden">
                        <div className="flex flex-col md:flex-row h-full">
                            <CardHeader className="flex-1">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                    <Trophy className="text-primary" />
                                </div>
                                <CardTitle>Рейтинг и Профиль</CardTitle>
                                <CardDescription>
                                    Собирай статистику, подтверждай посещения и
                                    повышай свой статус в сообществе.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1 p-6 flex items-center justify-center bg-muted/20">
                                <div className="w-full h-full min-h-[120px] border-2 border-dashed border-muted-foreground/20 rounded-lg flex items-center justify-center text-xs text-muted-foreground">
                                    <Users className="w-4 h-4 mr-2" />[
                                    Предпросмотр личного профиля ]
                                </div>
                            </CardContent>
                        </div>
                    </Card>
                </div>
            </section>

            {/* --- FOOTER --- */}
            <footer className="border-t py-12 px-6 bg-card/50">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2 font-bold text-xl">
                        <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground">
                            S
                        </div>
                        Sport Network
                    </div>
                    <p className="text-muted-foreground text-sm">
                        © 2024 Sport Network. Объединяем любителей спорта.
                    </p>
                    <div className="flex gap-6 text-sm text-muted-foreground">
                        <a
                            href="#"
                            className="hover:text-primary transition-colors"
                        >
                            GitHub
                        </a>
                        <a
                            href="#"
                            className="hover:text-primary transition-colors"
                        >
                            О проекте
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
