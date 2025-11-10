import { AppBar } from '../components/AppBar'
import { Card } from '../components/Card'
import { useTelegram } from '../contexts/TelegramContext'
import './FeedbackScreen.css'

export function FeedbackScreen() {
  const { openTelegramLink, openLink } = useTelegram()

  const handleContactAdmin = () => {
    openTelegramLink('https://t.me/studio_admin')
  }

  const handleInstagram = () => {
    openLink('https://instagram.com/photostudio')
  }

  const handleWebsite = () => {
    openLink('https://example.com')
  }

  return (
    <div className="feedback-screen">
      <AppBar title="Обратная связь" showBackButton />

      <div className="feedback-content">
        <div className="feedback-intro">
          <h2 className="feedback-title">Мы всегда на связи!</h2>
          <p className="feedback-description">
            По любым вопросам о съемке, бронировании или работе студии
            вы можете связаться с нами удобным способом.
          </p>
        </div>

        <div className="feedback-methods">
          <Card className="feedback-card" clickable onClick={handleContactAdmin}>
            <div className="feedback-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="feedback-card-content">
              <h3 className="feedback-card-title">Написать в Telegram</h3>
              <p className="feedback-card-text">Свяжитесь с администратором</p>
            </div>
            <div className="feedback-card-arrow">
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

          <Card className="feedback-card" clickable onClick={handleInstagram}>
            <div className="feedback-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <div className="feedback-card-content">
              <h3 className="feedback-card-title">Instagram</h3>
              <p className="feedback-card-text">@photostudio</p>
            </div>
            <div className="feedback-card-arrow">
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

          <Card className="feedback-card" clickable onClick={handleWebsite}>
            <div className="feedback-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div className="feedback-card-content">
              <h3 className="feedback-card-title">Наш сайт</h3>
              <p className="feedback-card-text">example.com</p>
            </div>
            <div className="feedback-card-arrow">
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
        </div>

        <div className="feedback-contacts">
          <h3 className="feedback-contacts-title">Контактная информация</h3>
          <div className="feedback-contact-item">
            <span className="feedback-contact-label">Телефон:</span>
            <span className="feedback-contact-value">+7 (900) 000-00-00</span>
          </div>
          <div className="feedback-contact-item">
            <span className="feedback-contact-label">Email:</span>
            <span className="feedback-contact-value">info@example.com</span>
          </div>
          <div className="feedback-contact-item">
            <span className="feedback-contact-label">Адрес:</span>
            <span className="feedback-contact-value">г. Москва, ул. Примерная, д. 1</span>
          </div>
        </div>
      </div>
    </div>
  )
}
