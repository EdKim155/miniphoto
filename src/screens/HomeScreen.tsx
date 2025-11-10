import { useAuth } from '../contexts/AuthContext'
import { UserRole } from '../types'
import { SectionCard } from '../components/SectionCard'
import './HomeScreen.css'

export function HomeScreen() {
  const { user } = useAuth()

  return (
    <div className="home-screen">
      <div className="home-header">
        <h1 className="home-title">Привет, {user?.firstName}!</h1>
        <p className="home-subtitle">Твоя фотостудия в Telegram</p>
      </div>

      <div className="home-sections">
        <SectionCard
          icon={<CameraIcon />}
          title="Что такое студия?"
          description="Узнай больше о нашей фотостудии"
          to="/about"
        />

        <SectionCard
          icon={<InfoIcon />}
          title="Как это работает?"
          description="Пошаговая инструкция работы с нами"
          to="/how-it-works"
        />

        <SectionCard
          icon={<CalendarIcon />}
          title="Записаться на съемку"
          description="Выбери удобное время для фотосессии"
          to="/booking"
        />

        <SectionCard
          icon={<ListIcon />}
          title="Мои записи"
          description="Просмотр и управление бронированиями"
          to="/my-bookings"
        />

        <SectionCard
          icon={<GalleryIcon />}
          title="Мои съемки (Live-фото)"
          description="Смотри фото в реальном времени"
          to="/live-gallery"
        />

        <SectionCard
          icon={<BookIcon />}
          title="Гайдбук для съемки"
          description="Референсы и подсказки для съемки"
          to="/guidebook"
        />

        <SectionCard
          icon={<MessageIcon />}
          title="Обратная связь"
          description="Свяжись с нами по любым вопросам"
          to="/feedback"
        />

        {(user?.role === UserRole.ADMIN || user?.role === UserRole.DIRECTOR) && (
          <SectionCard
            icon={<AdminIcon />}
            title="Админ-панель"
            description="Управление съемками и клиентами"
            to="/admin"
          />
        )}

        {user?.role === UserRole.DIRECTOR && (
          <SectionCard
            icon={<ChartIcon />}
            title="Панель директора"
            description="Аналитика и рассылки"
            to="/director"
          />
        )}
      </div>
    </div>
  )
}

// SVG Icons
function CameraIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13" r="4" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path d="M12 16v-4M12 8h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function ListIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function GalleryIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
      <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function BookIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 006.5 22H20V2H6.5A2.5 2.5 0 004 4.5v15z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MessageIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function AdminIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M18 20V10M12 20V4M6 20v-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
