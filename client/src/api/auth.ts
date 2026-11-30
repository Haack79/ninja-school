import type { User } from "@/types/user"

const API_URL = "http://127.0.0.1:8000"

async function readError(response: Response): Promise<string> {
    const data = await response.json().catch(() => null)
    if (data && typeof data.detail === "string") {
        return data.detail
    }
    return "Request failed"
}

export async function signUp(input: {
    username: string
    email: string
    password: string
    ninja_name: string
}): Promise<{ user: User }> {
    const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(input),
    })
    if (!response.ok) {
        throw new Error(await readError(response))
    }
    return response.json()
}

export async function signIn(input: {
    username: string
    password: string
}): Promise<{ user: User }> {
    const response = await fetch(`${API_URL}/api/auth/signin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(input),
    })
    if (!response.ok) {
        throw new Error(await readError(response))
    }
    return response.json()
}
