import { AuthForms } from '@/components/auth/auth-forms'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  
  const handleLogin = async (data: any) => {
    console.log('Login data:', data)
    
    // Simple mock login for MVP
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      alert(`Welcome back! Logged in as ${data.email}`)
      router.push('/') // Redirect to home using Next.js router
    } catch (error) {
      console.error('Login failed:', error)
      alert('Login failed. Please try again.')
    }
  }

  return (
    <AuthForms 
      mode="login" 
      onSubmit={handleLogin}
    />
  )
}