import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
            <h1 className="text-9xl font-extrabold text-primary">404</h1>
            <h2 className="text-3xl font-bold mt-4">
                Упс! Страница не найдена
            </h2>
            <p className="text-muted-foreground mt-2 mb-8">
                Похоже, эта тренировка была слишком тяжелой, и страница "упала".
                Её больше не существует или она переехала.
            </p>
            <Button asChild>
                <Link href="/">Вернуться на главную</Link>
            </Button>
        </div>
    );
}
