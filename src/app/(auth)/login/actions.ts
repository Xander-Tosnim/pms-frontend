'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function signInWithEmail(prevState: any, formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const response = await fetch(`${process.env.BACKEND_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if(!response.ok) {
        return { error: data.message || 'Invalid Credentials' };
    }

    const cookieStore = await cookies();
    cookieStore.set('access_token', data.access_token, {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 24 * 3
    });

    redirect('/dashboard');
}