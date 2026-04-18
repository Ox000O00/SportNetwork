"use server";

import { refreshTokens } from "@/app/actions/auth";
import { cookies } from "next/headers";

export async function authorizedFetch(url: string, options: RequestInit = {}) {
    let cookieStore = await cookies();
    let token = cookieStore.get("access_token")?.value;

    const sendRequest = (t: string | undefined) =>
        fetch(url, {
            ...options,
            headers: {
                ...options.headers,
                Authorization: `Bearer ${t}`,
                "Content-Type": "application/json",
            },
        });

    let res = await sendRequest(token);

    if (res.status === 401) {
        const refreshRes = await refreshTokens();

        if (refreshRes.success) {
            cookieStore = await cookies();
            token = cookieStore.get("access_token")?.value;
            res = await sendRequest(token);
        }
    }

    return res;
}
