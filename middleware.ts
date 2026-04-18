import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
    const accessToken = request.cookies.get("access_token")?.value;
    const refreshToken = request.cookies.get("refresh_token")?.value;

    const isAuthPage =
        request.nextUrl.pathname.startsWith("/signin") ||
        request.nextUrl.pathname.startsWith("/signup");

    if (accessToken && isAuthPage) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    if (!accessToken && refreshToken && !isAuthPage) {
        try {
            const response = await fetch(
                `${process.env.API_URL}/users/refresh`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ refresh_token: refreshToken }),
                },
            );

            if (response.ok) {
                const data = await response.json();
                const res = NextResponse.next();

                res.cookies.set("access_token", data.access_token, {
                    httpOnly: true,
                    secure: true,
                    sameSite: "lax",
                    maxAge: 3600,
                });

                return res;
            }
        } catch (e) {
            console.error("Middleware refresh err: ", e);
        }
    }

    if (!accessToken && !isAuthPage) {
        return NextResponse.redirect(new URL("/signin", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/", "/signin", "/signup"],
};
