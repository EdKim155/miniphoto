import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { AppBar } from '../components/AppBar'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { LoadingScreen } from '../components/LoadingScreen'
import { Booking, BookingStatus } from '../types'
import { useTelegram } from '../contexts/TelegramContext'
import './BookingDetailScreen.css'

const mockBooking: Booking = {
  id: '1',
  userId: '1',
  date: '2024-12-15',
  time: '14:00',
  duration: 60,
  location: 'Студия 1',
  hallName: 'Зал "Лофт"',
  type: 'Индивидуальная съемка',
  status: BookingStatus.SCHEDULED,
  address: 'г. Москва, ул. Примерная, д. 1, оф. 100',
  mapUrl: 'https://yandex.ru/maps'
}

export function BookingDetailScreen() {
  const { id } = useParams()
  const { openLink, openTelegramLink, showAlert } = useTelegram()
  const [booking, setBooking] = useState<Booking | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setBooking(mockBooking)
      setIsLoading(false)
    }, 500)
  }, [id])

  const handleOpenMap = () => {
    if (booking?.mapUrl) {
      openLink(booking.mapUrl)
    }
  }

  const handleContactAdmin = () => {
    openTelegramLink('https://t.me/studio_admin')
  }

  const handleCancel = () => {
    showAlert('Для отмены записи свяжитесь с администратором')
  }

  if (isLoading || !booking) {
    return <LoadingScreen />
  }

  return (
    <div className="booking-detail-screen">
      <AppBar title="Детали записи" showBackButton />

      <div className="booking-detail-content">
        <Card className="booking-detail-main-card">
          <h2 className="booking-detail-title">{booking.type}</h2>
          <div className="booking-detail-status">
            {booking.status === BookingStatus.SCHEDULED && '✅ Запланирована'}
          </div>

          <div className="booking-detail-info">
            <div className="booking-detail-info-item">
              <span className="booking-detail-info-label">Дата и время</span>
              <span className="booking-detail-info-value">
                {new Date(booking.date).toLocaleDateString('ru', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
                , {booking.time}
              </span>
            </div>

            <div className="booking-detail-info-item">
              <span className="booking-detail-info-label">Продолжительность</span>
              <span className="booking-detail-info-value">{booking.duration} минут</span>
            </div>

            <div className="booking-detail-info-item">
              <span className="booking-detail-info-label">Зал</span>
              <span className="booking-detail-info-value">{booking.hallName}</span>
            </div>

            <div className="booking-detail-info-item">
              <span className="booking-detail-info-label">Адрес</span>
              <span className="booking-detail-info-value">{booking.address}</span>
            </div>
          </div>
        </Card>

        <div className="booking-detail-actions">
          <Button onClick={handleOpenMap} fullWidth>
            Открыть маршрут
          </Button>
          <Button onClick={handleContactAdmin} variant="secondary" fullWidth>
            Написать администратору
          </Button>
          {booking.status === BookingStatus.SCHEDULED && (
            <Button onClick={handleCancel} variant="text" fullWidth>
              Отменить запись
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
