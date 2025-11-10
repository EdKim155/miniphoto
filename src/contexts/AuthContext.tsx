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
    // Fast authentication for local testing
    const authenticateUser = () => {
      try {
        // Create mock user immediately
        const mockUser: User = tgUser ? {
          id: tgUser.id.toString(),
          telegramId: tgUser.id,
          firstName: tgUser.first_name,
          lastName: tgUser.last_name,
          role: getUserRoleFromId(tgUser.id),
          phone: '+79000000000'
        } : {
          // Fallback test user if no Telegram data (for local testing)
          id: '12345',
          telegramId: 12345,
          firstName: 'Тестовый',
          lastName: 'Пользователь',
          role: UserRole.CLIENT, // Change to ADMIN or DIRECTOR to test other roles
          phone: '+79000000000'
        }

        setUser(mockUser)
        setIsLoading(false)
      } catch (error) {
        console.error('Authentication error:', error)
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
  // 🔧 FOR TESTING: Uncomment one line below to force a specific role
  // return UserRole.CLIENT
  // return UserRole.ADMIN
  // return UserRole.DIRECTOR

  // Default: role based on last digit of Telegram ID
  // 0-6: client, 7-8: admin, 9: director
  const lastDigit = telegramId % 10

  if (lastDigit >= 9) return UserRole.DIRECTOR
  if (lastDigit >= 7) return UserRole.ADMIN
  return UserRole.CLIENT
}
