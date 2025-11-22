import { storeUser } from "../lib/actions";

export default function Register() {
    return (
        <form action={storeUser} className="h-screen flex flex-col justify-center items-center gap-4">
            <input type="email" name="email" placeholder="email..." />
            <input type="text" name="username" placeholder="username..." />
            <input type="password" name="password" placeholder="password..." />
            <button type="submit">Register!</button>
        </form>
    )
}
