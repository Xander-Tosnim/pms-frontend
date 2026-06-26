'use server'

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function tokenVerification(token: string) {

    const response = await fetch(`${process.env.BACKEND_URL}/auth/verify?token=${token}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
    });

    const data = await response.json();
    
    if (!response.ok) return { error: data.message || 'Invalid token' };

    const cookieStore = await cookies();
    cookieStore.set('access_token', data.access_token, {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 24 * 3
    });

    redirect('/dashboard')
};