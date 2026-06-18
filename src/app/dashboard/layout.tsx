import Sidebar from '@/components/Sidebar';
import { UserProvider } from '@/context/UserContext';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';


export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get('access_token')?.value;

  if (!token) redirect('/login');

  const response = await fetch(`${process.env.BACKEND_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` }
  });

  if (!response.ok) redirect('/login');

  const user = await response.json();

  return (
    <UserProvider user={user}>
      <div className='flex'>
        <Sidebar route='dashboard'/>
        {children}
      </div>
    </UserProvider>
  );
}