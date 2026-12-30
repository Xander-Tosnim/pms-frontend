'use server';

import { redirect } from 'next/navigation';

export async function signInWithEmail(prevState: unknown, formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    const response = await fetch(`${process.env.BACKEND_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if(!response.ok) return { error: data.message || 'Invalid Credentials' };

    redirect('/verify');
}