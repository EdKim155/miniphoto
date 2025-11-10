import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppBar } from '../components/AppBar'
import { Card } from '../components/Card'
import { EmptyState } from '../components/EmptyState'
import { SkeletonCard } from '../components/Skeleton'
import { Booking, BookingStatus } from '../types'
import { useTelegram } from '../contexts/TelegramContext'
import './MyBookingsScreen.css'

// Mock data
const mockBookings: Booking[] = [
  {
    id: '1',
    userId: '1',
    date: '2024-12-15',
    time: '14:00',
    duration: 60,
    location: 'Студия 1',
    hallName: 'Зал "Лофт"',
    type: 'Индивидуальная съемка',
    status: BookingStatus.SCHEDULED,
    address: 'г. Москва, ул. Примерная, д. 1'
  }
]

export function MyBookingsScreen() {
  const navigate = useNavigate()
  const { hapticFeedback } = useTelegram()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setBookings(mockBookings)
      setIsLoading(false)
    }, 800)
  }, [])

  const handleBookingClick = (bookingId: string) => {
    hapticFeedback('light')
    navigate(`/my-bookings/${bookingId}`)
  }

  const handleNewBooking = () => {
    navigate('/booking')
  }

  const getStatusLabel = (status: BookingStatus) => {
    const labels = {
      [BookingStatus.SCHEDULED]: 'Запланирована',
      [BookingStatus.IN_PROGRESS]: 'В процессе',
      [BookingStatus.COMPLETED]: 'Завершена',
      [BookingStatus.CANCELLED]: 'Отменена'
    }
    return labels[status]
  }

  const getStatusColor = (status: BookingStatus) => {
    const colors = {
      [BookingStatus.SCHEDULED]: 'status-scheduled',
      [BookingStatus.IN_PROGRESS]: 'status-in-progress',
      [BookingStatus.COMPLETED]: 'status-completed',
      [BookingStatus.CANCELLED]: 'status-cancelled'
    }
    return colors[status]
  }

  return (
    <div className="my-bookings-screen">
      <AppBar title="Мои записи" showBackButton />

      <div className="my-bookings-content">
        {isLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : bookings.length === 0 ? (
          <EmptyState
            icon={
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
                <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" />
              </svg>
            }
            title="У вас пока нет записей"
            description="Забронируйте время для съемки, чтобы увидеть записи здесь"
            actionLabel="Записаться на съемку"
            onAction={handleNewBooking}
          />
        ) : (
          <div className="my-bookings-list">
            {bookings.map((booking) => (
              <Card
                key={booking.id}
                clickable
                onClick={() => handleBookingClick(booking.id)}
                className="booking-card"
              >
                <div className="booking-card-header">
                  <div className="booking-card-date">
                    <span className="booking-card-day">
                      {new Date(booking.date).getDate()}
                    </span>
                    <span className="booking-card-month">
                      {new Date(booking.date).toLocaleDateString('ru', { month: 'short' })}
                    </span>
                  </div>
                  <div className="booking-card-info">
                    <h3 className="booking-card-title">{booking.type}</h3>
                    <p className="booking-card-time">{booking.time} • {booking.duration} мин</p>
                    <p className="booking-card-location">{booking.hallName}</p>
                  </div>
                  <span className={`booking-card-status ${getStatusColor(booking.status)}`}>
                    {getStatusLabel(booking.status)}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
