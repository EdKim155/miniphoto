import { useEffect, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import WebApp from '@twa-dev/sdk'
import { AppRouter } from './routes/AppRouter'
import { TelegramProvider } from './contexts/TelegramContext'
import { AuthProvider } from './contexts/AuthContext'
import './App.css'

function App() {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Initialize Telegram WebApp
    WebApp.ready()
    WebApp.expand()

    // Set header color to match design
    WebApp.setHeaderColor('#FFFFFF')
    WebApp.setBackgroundColor('#FFFFFF')

    // Enable closing confirmation
    WebApp.enableClosingConfirmation()

    setIsReady(true)
  }, [])

  if (!isReady) {
    return (
      <div className="app-loading">
        <div className="loading-spinner" />
        <p>Загрузка...</p>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <TelegramProvider>
        <AuthProvider>
          <AppRouter />
        </AuthProvider>
      </TelegramProvider>
    </BrowserRouter>
  )
}

export default App
