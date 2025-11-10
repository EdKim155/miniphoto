import { useAuth } from '../contexts/AuthContext'
import { Button } from '../components/Button'
import './PhoneVerificationScreen.css'

export function PhoneVerificationScreen() {
  const { requestPhone } = useAuth()

  return (
    <div className="phone-verification-screen">
      <div className="phone-verification-content">
        <div className="phone-verification-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
            <path
              d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="phone-verification-title">Привязка телефона</h1>
        <p className="phone-verification-description">
          Для использования приложения необходимо привязать номер телефона.
          Это позволит вам бронировать съемки и просматривать ваши фотографии.
        </p>
        <Button onClick={requestPhone} size="large" fullWidth>
          Запросить номер
        </Button>
      </div>
    </div>
  )
}
