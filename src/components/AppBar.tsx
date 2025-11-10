import { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTelegram } from '../contexts/TelegramContext'
import './AppBar.css'

interface AppBarProps {
  title: string
  showBackButton?: boolean
  rightElement?: ReactNode
}

export function AppBar({ title, showBackButton = false, rightElement }: AppBarProps) {
  const navigate = useNavigate()
  const { hapticFeedback } = useTelegram()

  const handleBackClick = () => {
    hapticFeedback('light')

    if (window.history.length > 1) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  return (
    <div className="app-bar">
      <div className="app-bar-content">
        {showBackButton && (
          <button className="app-bar-back" onClick={handleBackClick}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
        <h1 className="app-bar-title">{title}</h1>
        {rightElement && <div className="app-bar-right">{rightElement}</div>}
      </div>
    </div>
  )
}
