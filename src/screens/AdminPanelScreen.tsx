import { useState, useEffect } from 'react'
import { AppBar } from '../components/AppBar'
import { Card } from '../components/Card'
import { Booking, BookingStatus } from '../types'
import { useTelegram } from '../contexts/TelegramContext'
import './AdminPanelScreen.css'

const mockUpcomingBookings: Booking[] = [
  {
    id: '1',
    userId: '123',
    date: '2024-12-15',
    time: '14:00',
    duration: 60,
    location: 'Студия 1',
    hallName: 'Зал "Лофт"',
    type: 'Индивидуальная',
    status: BookingStatus.SCHEDULED,
    address: 'г. Москва, ул. Примерная, д. 1'
  }
]

export function AdminPanelScreen() {
  const { openTelegramLink, showAlert } = useTelegram()
  const [activeShootings] = useState(2)
  const [todayShootings] = useState(5)
  const [upcomingBookings, setUpcomingBookings] = useState<Booking[]>([])
  const [, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setUpcomingBookings(mockUpcomingBookings)
      setIsLoading(false)
    }, 500)
  }, [])

  const handleContactClient = (userId: string) => {
    openTelegramLink(`https://t.me/user${userId}`)
  }

  const handleManageSchedule = () => {
    showAlert('Скоро здесь можно будет переносить и отменять съемки прямо из mini app.')
  }

  return (
    <div className="admin-panel-screen">
      <AppBar title="Админ-панель" showBackButton />

      <div className="admin-panel-content">
        <div className="admin-stats">
          <Card className="admin-stat-card">
            <div className="admin-stat-value">{activeShootings}</div>
            <div className="admin-stat-label">Активные съемки</div>
          </Card>

          <Card className="admin-stat-card">
            <div className="admin-stat-value">{todayShootings}</div>
            <div className="admin-stat-label">Съемок сегодня</div>
          </Card>
        </div>

        <div className="admin-section">
          <h2 className="admin-section-title">Ближайшие съемки</h2>

          {upcomingBookings.length === 0 ? (
            <Card className="admin-empty-card">
              <p>Нет запланированных съемок</p>
            </Card>
          ) : (
            <div className="admin-bookings-list">
              {upcomingBookings.map((booking) => (
                <Card key={booking.id} className="admin-booking-card">
                  <div className="admin-booking-header">
                    <div className="admin-booking-time">
                      <span className="admin-booking-date">
                        {new Date(booking.date).toLocaleDateString('ru', {
                          day: 'numeric',
                          month: 'short'
                        })}
                      </span>
                      <span className="admin-booking-hour">{booking.time}</span>
                    </div>
                    <div className="admin-booking-info">
                      <h3 className="admin-booking-title">{booking.type}</h3>
                      <p className="admin-booking-details">
                        {booking.hallName} • {booking.duration} мин
                      </p>
                    </div>
                  </div>

                  <div className="admin-booking-actions">
                    <button
                      className="admin-booking-action-btn"
                      onClick={() => handleContactClient(booking.userId)}
                    >
                      Открыть чат с клиентом
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        <div className="admin-section">
          <h2 className="admin-section-title">Управление расписанием</h2>
          <Card clickable onClick={handleManageSchedule} className="admin-feature-card">
            <div className="admin-feature-icon">⚠️</div>
            <div className="admin-feature-content">
              <h3 className="admin-feature-title">В разработке</h3>
              <p className="admin-feature-description">
                Скоро здесь появится возможность управлять расписанием
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
