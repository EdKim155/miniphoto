import { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import WebApp from '@twa-dev/sdk'
import { AppRouter } from './routes/AppRouter'
import { TelegramProvider } from './contexts/TelegramContext'
import { AuthProvider } from './contexts/AuthContext'
import './App.css'

function App() {
  useEffect(() => {
    // Initialize Telegram WebApp
    WebApp.ready()
    WebApp.expand()

    // Set header color to match design
    WebApp.setHeaderColor('#FFFFFF')
    WebApp.setBackgroundColor('#FFFFFF')

    // Enable closing confirmation
    WebApp.enableClosingConfirmation()
  }, [])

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
