'use client'

import { createContext, useContext } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'USER' | 'ADMIN';
}

const UserContext = createContext<User | null>(null);

export function UserProvider({ user, children }: { user: User, children: React.ReactNode }) {
  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}