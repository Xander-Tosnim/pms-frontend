import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import LoginForm from './_components/LoginForm'

export default async function LoginPage() {
  const cookieStore = await cookies()
  const accessToken = cookieStore.get('access_token')

  if (accessToken?.value) {
    redirect('/dashboard')
  }

  return <LoginForm />
}