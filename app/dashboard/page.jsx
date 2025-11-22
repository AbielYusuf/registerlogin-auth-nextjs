import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"
import LogoutButtton from "../components/LogoutButton"

export default async function Dashboard() {
    const session = await getServerSession(authOptions)
    const user = session?.user

    console.log(session)

    return (
    <div className="flex flex-col justify-center items-center h-screen">
        <h1>Selamat Datang! {user?.name}</h1>
        <LogoutButtton/>
    </div>
    )
}