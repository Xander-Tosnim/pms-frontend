'use server'

import { cookies } from 'next/headers';

export async function addMember(propertyId: string, body: { userId?: string; email?: string; role: string; rentAmount?: number }) {
    const cookieStore = await cookies();
    const token = cookieStore.get('access_token')?.value;
    if (!token) return { error: 'Not authenticated' };

    const response = await fetch(`${process.env.BACKEND_URL}/member/${propertyId}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(body)
    });

    const data = await response.json();
    if (!response.ok) return { error: data.message || 'Something went wrong' };
    return data;
}

export async function memberByEmail(userEmail: string) {
    const cookieStore = await cookies();
    const token = cookieStore.get('access_token')?.value;
    if (!token) return { error: 'Not authenticated' };

    const response = await fetch(`${process.env.BACKEND_URL}/member`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ email: userEmail })
    });

    const data = await response.json();
    if (!response.ok) return { error: data.message || 'Something went wrong' };
    return data;
}

export async function getAllMembers() {
    const cookieStore = await cookies();
    const token = cookieStore.get('access_token')?.value;
    if (!token) return { error: 'Not authenticated' };

    const response = await fetch(`${process.env.BACKEND_URL}/member`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
    });

    const data = await response.json();
    if (!response.ok) return { error: data.message || 'Something went wrong' };
    return data;
}