import { NextRequest, NextResponse } from "next/server";

const AUTH_URL = "https://test-api.live-server.xyz/auth/login";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        const upstreamResponse = await fetch(AUTH_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });

        const payload = await upstreamResponse.json();
        const response = NextResponse.json(payload, {
            status: upstreamResponse.status,
        });

        const setCookies =
            typeof upstreamResponse.headers.getSetCookie === "function"
                ? upstreamResponse.headers.getSetCookie()
                : upstreamResponse.headers.get("set-cookie");

        if (Array.isArray(setCookies)) {
            setCookies.forEach((cookie) => {
                response.headers.append("set-cookie", cookie);
            });
        } else if (setCookies) {
            response.headers.append("set-cookie", setCookies);
        }

        const accessToken = payload?.token;
        if (accessToken) {
            response.cookies.set("accessToken", accessToken, {
                httpOnly: true,
                sameSite: "lax",
                path: "/",
                maxAge: 60 * 60,
            });
        }

        return response;
    } catch (error) {
        console.error("Login proxy failed", error);
        return NextResponse.json(
            { message: "Unable to reach authentication service" },
            { status: 500 }
        );
    }
}
