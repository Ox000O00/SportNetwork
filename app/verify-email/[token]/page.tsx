"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Loader2, XCircle } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export default function VerifyEmailPage() {
    const params = useParams();
    const router = useRouter();
    const token = params.token as string;

    const [status, setStatus] = useState<"loading" | "success" | "error">(
        "loading",
    );
    const verifiedRef = useRef(false);

    useEffect(() => {
        if (!token) {
            setStatus("error");
            return;
        }

        if (verifiedRef.current) return;
        verifiedRef.current = true;

        const verify = async () => {
            try {
                const apiUrl = `${process.env.API_URL}/users/verify-email?token=${token}`;

                const res = await fetch(apiUrl, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                });

                const data = await res.json();

                if (res.ok && data.verified === true) {
                    setStatus("success");
                    toast.success("Аккаунт активирован!");
                    setTimeout(() => router.push("/signin"), 5000);
                } else {
                    console.error("Ошибка активации:", data);
                    setStatus("error");
                    toast.error(data.detail || "Ссылка недействительна");
                }
            } catch (err) {
                setStatus("error");
                console.error("Network error:", err);
                toast.error("Ошибка соединения с сервером");
            }
        };

        verify();
    }, [token, router]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-50/50 dark:bg-transparent px-4">
            <Card className="w-full max-w-md shadow-2xl border-t-4 border-t-primary">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">
                        Подтверждение почты
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center py-10 space-y-4 text-center">
                    {status === "loading" && (
                        <>
                            <Loader2 className="w-16 h-16 animate-spin text-primary" />
                        </>
                    )}

                    {status === "success" && (
                        <>
                            <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                                <CheckCircle2 className="w-12 h-12 text-green-600" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-xl font-bold text-green-600">
                                    Успешно!
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    Ваш профиль активирован. <br /> Сейчас мы
                                    перенаправим вас на вход.
                                </p>
                            </div>
                        </>
                    )}

                    {status === "error" && (
                        <>
                            <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-full">
                                <XCircle className="w-12 h-12 text-destructive" />
                            </div>
                            <p className="text-destructive font-medium">
                                Не удалось подтвердить почту. <br /> Ссылка
                                устарела или токен неверен.
                            </p>
                        </>
                    )}
                </CardContent>
                <CardFooter className="bg-muted/10 border-t p-6">
                    <Button
                        onClick={() =>
                            router.push(
                                status === "success" ? "/signin" : "/signup",
                            )
                        }
                        className="w-full gap-2 font-bold"
                        variant={status === "error" ? "destructive" : "default"}
                    >
                        {status === "success"
                            ? "Войти сейчас"
                            : "На регистрацию"}
                        <ArrowRight className="w-4 h-4" />
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
