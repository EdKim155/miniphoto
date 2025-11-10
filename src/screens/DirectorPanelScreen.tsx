import { useState, useEffect } from 'react'
import { AppBar } from '../components/AppBar'
import { Card } from '../components/Card'
import { Analytics } from '../types'
import { useTelegram } from '../contexts/TelegramContext'
import './DirectorPanelScreen.css'

const mockAnalytics: Analytics = {
  shootingsThisWeek: 12,
  shootingsThisMonth: 48,
  newClientsThisMonth: 15,
  revenue: 250000,
  activeShootings: 3
}

export function DirectorPanelScreen() {
  const { showAlert } = useTelegram()
  const [analytics, setAnalytics] = useState<Analytics | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setAnalytics(mockAnalytics)
      setIsLoading(false)
    }, 500)
  }, [])

  const handleCreateNewsletter = () => {
    showAlert(
      'Функция рассылок появится в последующих обновлениях. ' +
      'Пока вы можете делать рассылки через администратора или CRM.'
    )
  }

  if (isLoading || !analytics) {
    return (
      <div className="director-panel-screen">
        <AppBar title="Панель директора" showBackButton />
        <div className="director-panel-loading">
          <div className="loading-spinner" />
        </div>
      </div>
    )
  }

  return (
    <div className="director-panel-screen">
      <AppBar title="Панель директора" showBackButton />

      <div className="director-panel-content">
        <div className="director-section">
          <h2 className="director-section-title">Аналитика</h2>

          <div className="director-analytics-grid">
            <Card className="director-analytics-card">
              <div className="director-analytics-value">
                {analytics.shootingsThisWeek}
              </div>
              <div className="director-analytics-label">Съемок за неделю</div>
              <div className="director-analytics-trend">
                <span className="director-analytics-trend-positive">+15%</span>
                <span>от прошлой недели</span>
              </div>
            </Card>

            <Card className="director-analytics-card">
              <div className="director-analytics-value">
                {analytics.shootingsThisMonth}
              </div>
              <div className="director-analytics-label">Съемок за месяц</div>
              <div className="director-analytics-trend">
                <span className="director-analytics-trend-positive">+8%</span>
                <span>от прошлого месяца</span>
              </div>
            </Card>

            <Card className="director-analytics-card">
              <div className="director-analytics-value">
                {analytics.newClientsThisMonth}
              </div>
              <div className="director-analytics-label">Новых клиентов</div>
              <div className="director-analytics-trend">
                <span className="director-analytics-trend-positive">+23%</span>
                <span>за месяц</span>
              </div>
            </Card>

            <Card className="director-analytics-card">
              <div className="director-analytics-value">
                {(analytics.revenue / 1000).toFixed(0)}К
              </div>
              <div className="director-analytics-label">Доход за месяц</div>
              <div className="director-analytics-trend">
                <span className="director-analytics-trend-positive">+12%</span>
                <span>от плана</span>
              </div>
            </Card>
          </div>
        </div>

        <div className="director-section">
          <h2 className="director-section-title">Рассылки</h2>

          <Card clickable onClick={handleCreateNewsletter} className="director-feature-card">
            <div className="director-feature-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 6l-10 7L2 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="director-feature-content">
              <h3 className="director-feature-title">Создать рассылку</h3>
              <p className="director-feature-description">
                Отправить сообщение всем клиентам
              </p>
            </div>
            <div className="director-feature-badge">Скоро</div>
          </Card>
        </div>

        <div className="director-section">
          <h2 className="director-section-title">Расширенная аналитика</h2>

          <Card className="director-placeholder-card">
            <div className="director-placeholder-icon">📊</div>
            <h3 className="director-placeholder-title">В разработке</h3>
            <p className="director-placeholder-description">
              Подробная аналитика, графики и отчеты появятся в следующих версиях приложения
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
