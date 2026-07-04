'use server'

import { cookies } from "next/headers";

export async function createUnit(body: {
  name: string;
  propertyId: string;
  floor: number;
  state?: string;
  rentAmount?: number;
  occupiedBy?: string;
}[]) {
  const cookieStore = await cookies();
  const token = cookieStore.get('access_token')?.value;
  if (!token) return { error: 'Not authenticated' };

  const propertyId = body[0]?.propertyId;
  if (!propertyId) return { error: 'Property ID missing' };

  const response = await fetch(`${process.env.BACKEND_URL}/units/${propertyId}`, {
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