import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, UserRole } from '../types'
import { useTelegram } from './TelegramContext'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  needsPhoneVerification: boolean
  requestPhone: () => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user: tgUser } = useTelegram()
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [needsPhoneVerification, setNeedsPhoneVerification] = useState(false)

  useEffect(() => {
    // Simulate authentication check
    const authenticateUser = async () => {
      try {
        // In real app, this would call backend API with initData
        // For now, use mock data based on telegram user

        if (tgUser) {
          // Simulate API delay
          await new Promise(resolve => setTimeout(resolve, 500))

          // Mock: Check if user exists in system
          // For demo, we'll create a user based on telegram data
          const mockUser: User = {
            id: tgUser.id.toString(),
            telegramId: tgUser.id,
            firstName: tgUser.first_name,
            lastName: tgUser.last_name,
            // For demo: assign role based on user ID
            // In real app, this comes from backend
            role: getUserRoleFromId(tgUser.id),
            phone: tgUser.username ? '+79000000000' : undefined // Mock phone
          }

          // If no phone, request it
          if (!mockUser.phone) {
            setNeedsPhoneVerification(true)
          } else {
            setUser(mockUser)
          }
        }
      } catch (error) {
        console.error('Authentication error:', error)
      } finally {
        setIsLoading(false)
      }
    }

    authenticateUser()
  }, [tgUser])

  const requestPhone = () => {
    // In real app, this would use Telegram WebApp API to request phone
    // For now, just mock it
    if (tgUser) {
      const mockUser: User = {
        id: tgUser.id.toString(),
        telegramId: tgUser.id,
        firstName: tgUser.first_name,
        lastName: tgUser.last_name,
        role: getUserRoleFromId(tgUser.id),
        phone: '+79000000000' // Mock phone
      }
      setUser(mockUser)
      setNeedsPhoneVerification(false)
    }
  }

  const logout = () => {
    setUser(null)
  }

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    needsPhoneVerification,
    requestPhone,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

// Helper function to assign role based on telegram ID (for demo)
function getUserRoleFromId(telegramId: number): UserRole {
  // For demo purposes:
  // If ID ends with 0-6: client
  // If ID ends with 7-8: admin
  // If ID ends with 9: director
  const lastDigit = telegramId % 10

  if (lastDigit >= 9) return UserRole.DIRECTOR
  if (lastDigit >= 7) return UserRole.ADMIN
  return UserRole.CLIENT
}
