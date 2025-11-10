import { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTelegram } from '../contexts/TelegramContext'
import { Card } from './Card'
import './SectionCard.css'

interface SectionCardProps {
  icon: ReactNode
  title: string
  description: string
  to: string
  badge?: string | number
}

export function SectionCard({ icon, title, description, to, badge }: SectionCardProps) {
  const navigate = useNavigate()
  const { hapticFeedback } = useTelegram()

  const handleClick = () => {
    hapticFeedback('light')
    navigate(to)
  }

  return (
    <Card clickable onClick={handleClick} className="section-card">
      <div className="section-card-icon">{icon}</div>
      <div className="section-card-content">
        <div className="section-card-header">
          <h3 className="section-card-title">{title}</h3>
          {badge !== undefined && (
            <span className="section-card-badge">{badge}</span>
          )}
        </div>
        <p className="section-card-description">{description}</p>
      </div>
      <div className="section-card-arrow">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path
            d="M7.5 15L12.5 10L7.5 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </Card>
  )
}
