import { AppBar } from '../components/AppBar'
import { Button } from '../components/Button'
import { useTelegram } from '../contexts/TelegramContext'
import './BookingScreen.css'

export function BookingScreen() {
  const { openLink } = useTelegram()

  const handleBookingClick = () => {
    openLink('https://example.com/booking')
  }

  return (
    <div className="booking-screen">
      <AppBar title="Запись на съемку" showBackButton />

      <div className="booking-content">
        <div className="booking-info-card">
          <div className="booking-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>

          <h2 className="booking-title">Онлайн-бронирование</h2>
          <p className="booking-description">
            Запись на съемку пока происходит на нашем сайте. Выберите удобное
            время, зал и тип съемки. После подтверждения бронирование появится
            в разделе "Мои записи".
          </p>

          <div className="booking-features">
            <div className="booking-feature">
              <span className="booking-feature-icon">✓</span>
              <span>Выбор даты и времени</span>
            </div>
            <div className="booking-feature">
              <span className="booking-feature-icon">✓</span>
              <span>Разные залы и интерьеры</span>
            </div>
            <div className="booking-feature">
              <span className="booking-feature-icon">✓</span>
              <span>Мгновенное подтверждение</span>
            </div>
          </div>

          <Button onClick={handleBookingClick} fullWidth size="large">
            Перейти к записи
          </Button>
        </div>

        <div className="booking-notice">
          <p>
            <strong>Скоро:</strong> бронирование прямо в Telegram! Следите за обновлениями.
          </p>
        </div>
      </div>
    </div>
  )
}
