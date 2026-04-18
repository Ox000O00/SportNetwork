"use server";

import { loginSchema, registerSchema } from "@/lib/validations/auth";
import { cookies } from "next/headers";

export async function registerUser(values: unknown) {
    const validatedFields = registerSchema.safeParse(values);

    if (!validatedFields.success) {
        return { error: "Неверные данные" };
    }

    const { email, username, password, gender, birthDate } =
        validatedFields.data;

    const backendData = {
        username: username,
        email: email,
        password: password,
        date_of_birth: birthDate,
        gender: gender,
    };
    try {
        const apiUrl = `${process.env.API_URL}/users/register`;
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(backendData),
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                error: data.detail || data.message || "Ошибка регистрации",
            };
        }

        return { success: true, user: data.user };
    } catch (e) {
        console.error("Fetch error:", e);
        return { error: "Сервер API недоступен" };
    }
}

export async function loginUser(values: unknown) {
    const validationFields = loginSchema.safeParse(values);

    if (!validationFields.success) {
        return { error: "Неверный формат данных" };
    }

    try {
        const response = await fetch(`${process.env.API_URL}/users/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(validationFields.data),
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                error:
                    data.detail?.[0]?.msg ||
                    data.message ||
                    "Ошибка авторизации",
            };
        }

        const cookieStore = await cookies();

        cookieStore.set("access_token", data.access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 3600,
            path: "/",
        });
        cookieStore.set("refresh_token", data.refresh_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 604800,
            path: "/",
        });

        return { success: true };
    } catch (e) {
        console.error("Fetch error:", e);
        return { error: "Сервер API недоступен" };
    }
}

export async function getMe() {
    const token = (await cookies()).get("access_token")?.value;

    if (!token) return null;

    try {
        const response = await fetch(`${process.env.API_URL}/users/me`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        if (!response.ok) return null;
        return await response.json();
    } catch (e) {
        return null;
    }
}

export async function refreshTokens() {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get("refresh_token")?.value;

    if (!refreshToken) {
        return { success: false, error: "No refresh token" };
    }

    try {
        const response = await fetch(`${process.env.API_URL}/users/refresh`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ refresh_token: refreshToken }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error("Refresh token failed");
        }

        cookieStore.set("access_token", data.access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
        });

        if (data.refresh_token) {
            cookieStore.set("refresh_token", data.refresh_token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
            });
        }

        return { success: true };
    } catch (e) {
        cookieStore.delete("access_token");
        cookieStore.delete("refresh_token");
        return { success: false, error: "Session Expired" };
    }
}
