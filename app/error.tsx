"use client";

import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Critical Error:", error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
            <div className="bg-red-100 p-4 rounded-full mb-4">
                <span className="text-4xl">⚠️</span>
            </div>
            <h2 className="text-2xl font-bold">
                Что-то пошло не так на сервере
            </h2>
            <p className="text-muted-foreground mt-2 mb-6">
                Мы уже в курсе и чиним это. Попробуйте обновить страницу.
            </p>
            <div className="flex gap-4">
                <Button onClick={() => reset()} variant="default">
                    Попробовать снова
                </Button>
                <Button
                    onClick={() => window.location.reload()}
                    variant="outline"
                >
                    Обновить страницу
                </Button>
            </div>
        </div>
    );
}
