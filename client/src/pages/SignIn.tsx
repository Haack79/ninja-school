import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"

import { signIn } from "@/api/auth"

export const SignIn = () => {
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)
        setIsLoading(true)
        try {
            await signIn({ username, password })
            navigate("/")
        } catch (err) {
            setError(err instanceof Error ? err.message : "Could not sign in")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="p-8 max-w-md mx-auto">
            <h1 className="text-2xl font-semibold mb-4">Sign in</h1>
            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                <input
                    className="border border-gray-200 rounded p-2"
                    placeholder="Username or email"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    autoComplete="username"
                    required
                />
                <input
                    className="border border-gray-200 rounded p-2"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                />
                {error ? <p>{error}</p> : null}
                <button
                    className="border border-gray-200 rounded p-2"
                    type="submit"
                    disabled={isLoading}
                >
                    {isLoading ? "Signing in..." : "Sign in"}
                </button>
            </form>
            <p className="mt-4">
                Not yet on the path to being a ninja yet? <Link to="/signup">Sign up</Link>
            </p>
        </div>
    )
}
