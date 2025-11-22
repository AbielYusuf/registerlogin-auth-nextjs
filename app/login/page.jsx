"use client"

import Link from "next/link"
import React from "react"
import { signIn } from "next-auth/react"
import { redirect } from "next/navigation"

export default function Login() {
    async function handleLogin(formData) {

        const response = await signIn("credentials", { 
            redirect    : false,
            email       : formData.get("email"),
            password    : formData.get("password")
        })

        if (!response.ok) {
            alert("Login failed!")
            return
        }

        redirect("/dashboard")

    }

    return (
        <form action={handleLogin} className="h-screen flex flex-col justify-center items-center gap-4">
            <input type="email" name="email" placeholder="email..." />
            <input type="password" name="password" placeholder="password..." />
            <button type="submit">Login</button>
            <Link href="/register">Create an account</Link>
        </form>
    )
}
