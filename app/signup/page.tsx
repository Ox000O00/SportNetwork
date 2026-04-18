"use client";

import { registerUser } from "@/app/actions/auth";
import { registerSchema } from "@/lib/validations/auth";
import { useAuthStore } from "@/store/use-auth-store";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    ArrowRight,
    Cake,
    CheckCircle2,
    Lock,
    Mail,
    User,
    VenusAndMars,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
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
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

type RegisterValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
    const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
    const setAuth = useAuthStore((state) => state.setAuth);
    const router = useRouter();

    const form = useForm<RegisterValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            email: "",
            username: "",
            password: "",
            confirmPassword: "",
            gender: undefined,
            birthDate: "",
        },
    });

    async function onSubmit(data: RegisterValues) {
        const res = await registerUser(data);

        if (res?.error) {
            const msg = res.error;
            console.log("Устанавливаю ошибку в форму:", msg);

            if (msg.toLowerCase().includes("username")) {
                form.setError("username", {
                    type: "manual",
                    message: msg,
                });
            } else if (msg.toLowerCase().includes("email")) {
                form.setError("email", {
                    type: "manual",
                    message: msg,
                });
            } else {
                toast.error("Ошибка регистрации", { description: msg });
            }
        } else {
            setIsVerifyModalOpen(true);
            if (res.user) setAuth(res.user);
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-50/50 dark:bg-transparent px-4 py-12">
            <div className="relative w-full max-w-md">
                <div className="absolute -top-4 -left-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />

                <Card className="relative w-full shadow-2xl border-t-4 border-t-primary overflow-hidden">
                    <CardHeader className="space-y-1 pb-6 text-center">
                        <CardTitle className="text-3xl font-extrabold tracking-tight">
                            Присоединяйся
                        </CardTitle>
                        <CardDescription className="text-base">
                            Создай профиль в{" "}
                            <span className="font-semibold text-foreground">
                                Sport Network
                            </span>
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form
                            id="register-form"
                            onSubmit={form.handleSubmit(onSubmit)}
                        >
                            <FieldGroup className="gap-5">
                                <Controller
                                    name="email"
                                    control={form.control}
                                    render={({ field, fieldState }) => (
                                        <Field
                                            data-invalid={fieldState.invalid}
                                        >
                                            <FieldLabel className="flex items-center gap-2">
                                                <Mail className="w-4 h-4 text-muted-foreground" />
                                                Email
                                            </FieldLabel>
                                            <Input
                                                {...field}
                                                placeholder="sportsman@example.com"
                                                className="bg-muted/30"
                                            />
                                            <FieldError
                                                errors={[fieldState.error]}
                                            />
                                        </Field>
                                    )}
                                />

                                <div className="grid grid-cols-2 gap-4">
                                    <Controller
                                        name="gender"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel className="flex items-center gap-2">
                                                    <VenusAndMars className="w-4 h-4 text-muted-foreground" />
                                                    Пол
                                                </FieldLabel>
                                                <Select
                                                    onValueChange={
                                                        field.onChange
                                                    }
                                                    defaultValue={field.value}
                                                >
                                                    <SelectTrigger className="bg-muted/30">
                                                        <SelectValue placeholder="Выбрать" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="man">
                                                            Мужской
                                                        </SelectItem>
                                                        <SelectItem value="women">
                                                            Женский
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FieldError
                                                    errors={[fieldState.error]}
                                                />
                                            </Field>
                                        )}
                                    />

                                    <Controller
                                        name="birthDate"
                                        control={form.control}
                                        render={({ field, fieldState }) => (
                                            <Field
                                                data-invalid={
                                                    fieldState.invalid
                                                }
                                            >
                                                <FieldLabel className="flex items-center gap-2">
                                                    <Cake className="w-4 h-4 text-muted-foreground" />
                                                    Рождение
                                                </FieldLabel>
                                                <Input
                                                    {...field}
                                                    type="date"
                                                    className="bg-muted/30 block"
                                                />
                                                <FieldError
                                                    errors={[fieldState.error]}
                                                />
                                            </Field>
                                        )}
                                    />
                                </div>

                                <Controller
                                    name="username"
                                    control={form.control}
                                    render={({ field, fieldState }) => (
                                        <Field
                                            data-invalid={fieldState.invalid}
                                        >
                                            <FieldLabel className="flex items-center gap-2">
                                                <User className="w-4 h-4 text-muted-foreground" />
                                                Никнейм
                                            </FieldLabel>
                                            <Input
                                                {...field}
                                                placeholder="ivan_strong"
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
                                            <FieldLabel className="flex items-center gap-2">
                                                <Lock className="w-4 h-4 text-muted-foreground" />
                                                Пароль
                                            </FieldLabel>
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

                                <Controller
                                    name="confirmPassword"
                                    control={form.control}
                                    render={({ field, fieldState }) => (
                                        <Field
                                            data-invalid={fieldState.invalid}
                                        >
                                            <FieldLabel className="flex items-center gap-2">
                                                <Lock className="w-4 h-4 text-muted-foreground" />
                                                Подтверждение
                                            </FieldLabel>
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
                                    className="w-full h-11 text-base font-semibold"
                                    disabled={form.formState.isSubmitting}
                                >
                                    {form.formState.isSubmitting ? (
                                        "Регистрация..."
                                    ) : (
                                        <>
                                            Начать тренировки{" "}
                                            <ArrowRight className="w-4 h-4 ml-2" />
                                        </>
                                    )}
                                </Button>
                            </FieldGroup>
                        </form>
                    </CardContent>

                    <CardFooter className="flex flex-col border-t bg-muted/20 py-4">
                        <p className="text-sm text-muted-foreground">
                            Уже есть аккаунт?{" "}
                            <Link
                                href="/signin"
                                className="font-semibold text-primary hover:underline"
                            >
                                Войти
                            </Link>
                        </p>
                    </CardFooter>
                </Card>
            </div>

            {/* модалка подтверждения почты после реги */}
            <Dialog
                open={isVerifyModalOpen}
                onOpenChange={(open) => {
                    setIsVerifyModalOpen(open);
                    if (!open) router.push("/signin");
                }}
            >
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader className="flex flex-col items-center pt-4">
                        <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                            <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
                        </div>
                        <DialogTitle className="text-2xl font-bold text-center">
                            Почти готово!
                        </DialogTitle>
                        <DialogDescription className="text-center text-base pt-2">
                            Мы отправили письмо на почту: <br />
                            <span className="font-bold text-foreground">
                                {form.getValues("email")}
                            </span>
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 text-center text-sm text-muted-foreground bg-muted/50 rounded-lg">
                        Нажми на ссылку в письме, чтобы активировать свой
                        профиль и начать пользоваться Sport Network.
                    </div>
                    <Button
                        onClick={() => router.push("/signin")}
                        className="w-full h-11"
                    >
                        Перейти к входу
                    </Button>
                </DialogContent>
            </Dialog>
        </div>
    );
}
