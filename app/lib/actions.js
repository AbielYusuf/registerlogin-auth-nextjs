"use server"

import bcrypt from 'bcryptjs';
import connection from './database';
import { redirect } from 'next/navigation';

export async function storeUser(formData) {
    const email      = formData.get("email")
    const username   = formData.get("username")
    const password   = bcrypt.hashSync(formData.get("password"));
    const role       = "user"

    await connection.execute(
        "insert into users (email, username, password, role) values (?, ?, ?, ?)",
        [email, username, password, role]
    );

    redirect('/login')
}

export async function getUserbyEmail(email) {
    const [users] = await connection.execute(
        "select * from users where email = ?",
        [email]
    );

    if (!users.length) {
        return null;
    }

    return users[0]
}