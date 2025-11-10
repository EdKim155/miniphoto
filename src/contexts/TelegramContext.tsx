import { createContext, useContext, ReactNode } from 'react'
import WebApp from '@twa-dev/sdk'

interface TelegramContextType {
  webApp: typeof WebApp
  user: typeof WebApp.initDataUnsafe.user
  openLink: (url: string) => void
  openTelegramLink: (url: string) => void
  showAlert: (message: string) => void
  showConfirm: (message: string) => Promise<boolean>
  hapticFeedback: (style: 'light' | 'medium' | 'heavy') => void
}

const TelegramContext = createContext<TelegramContextType | undefined>(undefined)

export function TelegramProvider({ children }: { children: ReactNode }) {
  const webApp = WebApp
  const user = webApp.initDataUnsafe.user

  const openLink = (url: string) => {
    webApp.openLink(url)
  }

  const openTelegramLink = (url: string) => {
    webApp.openTelegramLink(url)
  }

  const showAlert = (message: string) => {
    webApp.showAlert(message)
  }

  const showConfirm = (message: string): Promise<boolean> => {
    return new Promise((resolve) => {
      webApp.showConfirm(message, resolve)
    })
  }

  const hapticFeedback = (style: 'light' | 'medium' | 'heavy') => {
    if (style === 'light') {
      webApp.HapticFeedback.impactOccurred('light')
    } else if (style === 'medium') {
      webApp.HapticFeedback.impactOccurred('medium')
    } else {
      webApp.HapticFeedback.impactOccurred('heavy')
    }
  }

  const value: TelegramContextType = {
    webApp,
    user,
    openLink,
    openTelegramLink,
    showAlert,
    showConfirm,
    hapticFeedback
  }

  return (
    <TelegramContext.Provider value={value}>
      {children}
    </TelegramContext.Provider>
  )
}

export function useTelegram() {
  const context = useContext(TelegramContext)
  if (!context) {
    throw new Error('useTelegram must be used within TelegramProvider')
  }
  return context
}
