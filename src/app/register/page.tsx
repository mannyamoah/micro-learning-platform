import { AuthForms } from '@/components/auth/auth-forms'
import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const router = useRouter()
  
  const handleRegister = async (data: any) => {
    console.log('Registration data:', data)
    
    // Simple mock registration for MVP
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      alert(`Welcome to PropertyLearn, ${data.firstName}! Account created.`)
      router.push('/') // Redirect to home using Next.js router
    } catch (error) {
      console.error('Registration failed:', error)
      alert('Registration failed. Please try again.')
    }
  }

  return (
    <AuthForms 
      mode="register" 
      onSubmit={handleRegister}
    />
  )
}