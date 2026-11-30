import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"

import { signUp } from "@/api/auth"

export const SignUp = () => {
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [ninjaName, setNinjaName] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)
        setIsLoading(true)
        try {
            await signUp({
                username,
                email,
                password,
                ninja_name: ninjaName,
            })
            navigate("/signin")
        } catch (err) {
            setError(err instanceof Error ? err.message : "Could not sign up")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="p-8 max-w-md mx-auto">
            <h1 className="text-2xl font-semibold mb-4">Sign up</h1>
            <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                <input
                    className="border border-gray-200 rounded p-2"
                    placeholder="Username"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    autoComplete="username"
                    required
                />
                <input
                    className="border border-gray-200 rounded p-2"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                />
                <input
                    className="border border-gray-200 rounded p-2"
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="new-password"
                    required
                />
                <input
                    className="border border-gray-200 rounded p-2"
                    placeholder="Ninja name"
                    value={ninjaName}
                    onChange={(event) => setNinjaName(event.target.value)}
                    required
                />
                {error ? <p>{error}</p> : null}
                <button
                    className="border border-gray-200 rounded p-2"
                    type="submit"
                    disabled={isLoading}
                >
                    {isLoading ? "Creating account..." : "Create account"}
                </button>
            </form>
            <p className="mt-4">
                Already a ninja? <Link to="/signin">Sign in</Link>
            </p>
        </div>
    )
}
