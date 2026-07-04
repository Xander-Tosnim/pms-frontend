'use server'

import { cookies } from 'next/headers';

export async function getCurrentProperties() {
  const cookieStore = await cookies();
  const token = cookieStore.get('access_token')?.value;
  if (!token) return { error: 'Not authenticated' };
  const response = await fetch(`${process.env.BACKEND_URL}/property`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  if (!response.ok) return { error: data.message || 'Something Went Wrong' };
  return data;
}

export async function getPropertyById(id: string) {
  const cookieStore = await cookies();
  const token = cookieStore.get('access_token')?.value;
  if (!token) return { error: 'Not authenticated' };
  const response = await fetch(`${process.env.BACKEND_URL}/property/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  if (!response.ok) return { error: data.message || 'Something Went Wrong' };
  return data;
}

export async function createProperty(body: {
  name: string;
  location: string;
  size: string;
  type: string;
  description?: string;
  units: Array<any>;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get('access_token')?.value;
  if (!token) return { error: 'Not authenticated' };

  const response = await fetch(`${process.env.BACKEND_URL}/property`, {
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