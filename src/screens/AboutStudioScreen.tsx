import { AppBar } from '../components/AppBar'
import { Button } from '../components/Button'
import { useTelegram } from '../contexts/TelegramContext'
import './AboutStudioScreen.css'

export function AboutStudioScreen() {
  const { openLink } = useTelegram()

  const handleLearnMore = () => {
    openLink('https://example.com/studio')
  }

  return (
    <div className="about-studio-screen">
      <AppBar title="Что такое студия?" showBackButton />

      <div className="about-studio-content">
        <div className="about-studio-hero">
          <div className="about-studio-image-placeholder">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
              <path
                d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="13" r="4" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
        </div>

        <div className="about-studio-text">
          <h2 className="about-studio-heading">Современная фотостудия в центре города</h2>
          <p className="about-studio-paragraph">
            Мы - уютная фотостудия с профессиональным оборудованием и удобным расположением.
            Наша миссия - сделать процесс фотосъемки максимально комфортным и результативным.
          </p>

          <h3 className="about-studio-subheading">Наши преимущества:</h3>
          <ul className="about-studio-list">
            <li>Профессиональное освещение</li>
            <li>Уютные залы с разным интерьером</li>
            <li>Удобное расположение в центре</li>
            <li>Фото в реальном времени в Telegram</li>
            <li>Доступные цены</li>
          </ul>

          <p className="about-studio-paragraph">
            Мы работаем для того, чтобы каждый клиент получил качественные фотографии
            и приятные впечатления от съемки. Наша команда всегда готова помочь с выбором
            образа и позировки.
          </p>
        </div>

        <div className="about-studio-actions">
          <Button onClick={handleLearnMore} fullWidth size="large">
            Подробнее на сайте
          </Button>
        </div>
      </div>
    </div>
  )
}
