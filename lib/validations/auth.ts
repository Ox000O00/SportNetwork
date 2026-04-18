import * as z from "zod";

export const registerSchema = z
    .object({
        email: z.string().email("Неверный формат почты"),
        username: z.string().min(3, "Минимум 3 символа"),
        password: z.string().min(8, "Пароль слишком короткий"),
        gender: z.enum(["man", "women"], "Выберите пол"),
        birthDate: z.string().min(1, "Введите дату рождения"),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Пароли не совпадают",
        path: ["confirmPassword"],
    });

export const loginSchema = z.object({
    identifier: z.string().min(3, "Введите E-mail или Никшейм"),
    password: z.string().min(6, { message: "Пароль обязателен" }),
});
