"use client";

import { loginUser } from "@/app/actions/auth";
import { loginSchema } from "@/lib/validations/auth";
import { useAuthStore } from "@/store/use-auth-store";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, LogIn, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const setAuth = useAuthStore((state) => state.setAuth);
    const router = useRouter();

    const form = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: { identifier: "", password: "" },
    });

    async function onSubmit(data: LoginValues) {
        const res = await loginUser(data);

        if (res?.error) {
            const errorText = res.error.toLowerCase();
            const isAuthErr =
                errorText.includes("invalid credentials") ||
                errorText.includes("ошибка авторизации");

            if (isAuthErr) {
                const errConfig = {
                    type: "manual" as const,
                    message: "Неверный логин или пароль",
                };

                form.setError("identifier", errConfig);
                form.setError("password", errConfig);
                toast.error("Ошибка входа", {
                    description: "Проверьте правильность введенных данных",
                });
            } else {
                toast.error("Ошибка", { description: res.error });
            }
        } else {
            toast.success("С возращением!");
            if (res.user) setAuth(res.user);
            router.push("/");
            router.refresh();
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-50/50 dark:bg-transparent px-4 py-12">
            <div className="relative w-full max-w-md">
                {/* Декоративное свечение */}
                <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />

                <Card className="relative w-full shadow-2xl border-t-4 border-t-primary overflow-hidden">
                    <CardHeader className="space-y-1 pb-6 text-center">
                        <CardTitle className="text-3xl font-extrabold tracking-tight">
                            Вход
                        </CardTitle>
                        <CardDescription className="text-base">
                            Готов к новой тренировке?
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
                            <FieldGroup className="gap-5">
                                <Controller
                                    name="identifier"
                                    control={form.control}
                                    render={({ field, fieldState }) => (
                                        <Field
                                            data-invalid={fieldState.invalid}
                                        >
                                            <FieldLabel className="flex items-center gap-2 text-muted-foreground">
                                                <User className="w-4 h-4" />{" "}
                                                Email или Логин
                                            </FieldLabel>
                                            <Input
                                                {...field}
                                                type="text"
                                                placeholder="sportsman@example.com"
                                                className="bg-muted/30"
                                            />
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        </Field>
                                    )}
                                />

                                <Controller
                                    name="password"
                                    control={form.control}
                                    render={({ field, fieldState }) => (
                                        <Field
                                            data-invalid={fieldState.invalid}
                                        >
                                            <div className="flex items-center justify-between">
                                                <FieldLabel className="flex items-center gap-2 text-muted-foreground">
                                                    <Lock className="w-4 h-4" />{" "}
                                                    Пароль
                                                </FieldLabel>
                                                <Link
                                                    href="/forgot-password"
                                                    className="text-xs text-primary hover:underline"
                                                >
                                                    Забыли пароль?
                                                </Link>
                                            </div>
                                            <Input
                                                {...field}
                                                type="password"
                                                placeholder="••••••••"
                                                className="bg-muted/30"
                                            />
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        </Field>
                                    )}
                                />

                                <Button
                                    type="submit"
                                    className="w-full h-11 text-base font-bold"
                                    disabled={form.formState.isSubmitting}
                                >
                                    {form.formState.isSubmitting ? (
                                        "Входим..."
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            Войти в систему{" "}
                                            <LogIn className="w-4 h-4" />
                                        </span>
                                    )}
                                </Button>
                            </FieldGroup>
                        </form>
                    </CardContent>

                    <CardFooter className="flex flex-col border-t bg-muted/20 py-4">
                        <p className="text-sm text-muted-foreground">
                            Впервые у нас?{" "}
                            <Link
                                href="/signup"
                                className="font-semibold text-primary hover:underline"
                            >
                                Создать аккаунт
                            </Link>
                        </p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
