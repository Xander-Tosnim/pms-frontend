'use server';

import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function registerWithEmail(prevState: any, formData: FormData) {
    const name = formData.get('name') as string;
    const phone = formData.get('phone') as string;
    const email = (formData.get('email') as string)?.trim().toLowerCase();
    const password = formData.get('password') as string;

    const response = await fetch(`${process.env.BACKEND_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, password })
    });

    const data = await response.json();
    if (!response.ok) return { error: data.message || 'Something Went Wrong' };

    const cookieStore = await cookies();
    cookieStore.set('access_token', data.access_token, {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 24 * 3
    });

    redirect('/dashboard');
}