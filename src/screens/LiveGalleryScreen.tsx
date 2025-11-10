import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppBar } from '../components/AppBar'
import { EmptyState } from '../components/EmptyState'
import { Photo, SessionStatus } from '../types'
import { useTelegram } from '../contexts/TelegramContext'
import './LiveGalleryScreen.css'

// Mock photos with different aspect ratios for Pinterest-style layout
// Commented out for now - will be used when backend is ready
// const mockPhotos: Photo[] = [
//   {
//     id: '1',
//     url: 'photo1.jpg',
//     thumbnailUrl: 'thumb1.jpg',
//     width: 400,
//     height: 300,
//     createdAt: new Date().toISOString()
//   },
//   {
//     id: '2',
//     url: 'photo2.jpg',
//     thumbnailUrl: 'thumb2.jpg',
//     width: 400,
//     height: 500,
//     createdAt: new Date().toISOString()
//   },
//   {
//     id: '3',
//     url: 'photo3.jpg',
//     thumbnailUrl: 'thumb3.jpg',
//     width: 400,
//     height: 350,
//     createdAt: new Date().toISOString()
//   },
//   {
//     id: '4',
//     url: 'photo4.jpg',
//     thumbnailUrl: 'thumb4.jpg',
//     width: 400,
//     height: 450,
//     createdAt: new Date().toISOString()
//   }
// ]

export function LiveGalleryScreen() {
  const navigate = useNavigate()
  const { hapticFeedback } = useTelegram()
  const [photos, setPhotos] = useState<Photo[]>([])
  const [sessionStatus, setSessionStatus] = useState<SessionStatus>(SessionStatus.PENDING)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)

  useEffect(() => {
    // Simulate API call to check for active session
    setTimeout(() => {
      // Mock: No active session for demo
      setSessionStatus(SessionStatus.PENDING)
      setPhotos([])
      setIsLoading(false)
    }, 800)

    // Simulate WebSocket or polling for new photos
    // In real app, this would connect to WebSocket or poll API
  }, [])

  useEffect(() => {
    // Simulate new photos coming in during active session
    if (sessionStatus === SessionStatus.ACTIVE) {
      const interval = setInterval(() => {
        // Add new photo with animation
        const newPhoto: Photo = {
          id: Date.now().toString(),
          url: `photo${Date.now()}.jpg`,
          thumbnailUrl: `thumb${Date.now()}.jpg`,
          width: 400,
          height: 300 + Math.random() * 200,
          createdAt: new Date().toISOString()
        }
        setPhotos(prev => [newPhoto, ...prev])
      }, 5000)

      return () => clearInterval(interval)
    }
  }, [sessionStatus])

  const handlePhotoClick = (photo: Photo) => {
    hapticFeedback('medium')
    setSelectedPhoto(photo)
  }

  const handleCloseViewer = () => {
    setSelectedPhoto(null)
  }

  const handleViewBookings = () => {
    navigate('/my-bookings')
  }

  if (isLoading) {
    return (
      <div className="live-gallery-screen">
        <AppBar title="Мои съемки" showBackButton />
        <div className="live-gallery-loading">
          <div className="loading-spinner" />
        </div>
      </div>
    )
  }

  if (sessionStatus === SessionStatus.PENDING && photos.length === 0) {
    return (
      <div className="live-gallery-screen">
        <AppBar title="Мои съемки" showBackButton />
        <EmptyState
          icon={
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path
                d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="13" r="4" stroke="currentColor" strokeWidth="2" />
            </svg>
          }
          title="Сейчас у тебя нет активной съемки"
          description="Забронируй время для съемки, чтобы получать фото в реальном времени"
          actionLabel="Посмотреть мои записи"
          onAction={handleViewBookings}
        />
      </div>
    )
  }

  return (
    <div className="live-gallery-screen">
      <AppBar
        title="Мои съемки"
        showBackButton
        rightElement={
          sessionStatus === SessionStatus.ACTIVE && (
            <div className="live-indicator">
              <span className="live-indicator-dot" />
              <span className="live-indicator-text">Live</span>
            </div>
          )
        }
      />

      {sessionStatus === SessionStatus.COMPLETED && (
        <div className="live-gallery-notice">
          <p>Съемка завершена. Все фотографии доступны ниже.</p>
        </div>
      )}

      <div className="live-gallery-content">
        <div className="live-gallery-grid">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className="live-gallery-item fade-in"
              style={{
                animationDelay: `${index * 0.05}s`
              }}
              onClick={() => handlePhotoClick(photo)}
            >
              <div
                className="live-gallery-item-content"
                style={{
                  paddingBottom: `${(photo.height / photo.width) * 100}%`
                }}
              >
                <div className="live-gallery-item-placeholder">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
                    <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <div className="live-gallery-viewer" onClick={handleCloseViewer}>
          <div className="live-gallery-viewer-close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="live-gallery-viewer-content">
            <div className="live-gallery-viewer-placeholder">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
                <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
                <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
