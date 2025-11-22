"use client"

import { signOut } from "next-auth/react"

export default function LogoutButtton() {
    return (
         <button onClick={signOut} className="text-red-500">Logout</button>
    )
}