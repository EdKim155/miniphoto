import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { LoadingScreen } from '../components/LoadingScreen'
import { PhoneVerificationScreen } from '../screens/PhoneVerificationScreen'
import { HomeScreen } from '../screens/HomeScreen'
import { AboutStudioScreen } from '../screens/AboutStudioScreen'
import { HowItWorksScreen } from '../screens/HowItWorksScreen'
import { BookingScreen } from '../screens/BookingScreen'
import { MyBookingsScreen } from '../screens/MyBookingsScreen'
import { BookingDetailScreen } from '../screens/BookingDetailScreen'
import { LiveGalleryScreen } from '../screens/LiveGalleryScreen'
import { GuidebookScreen } from '../screens/GuidebookScreen'
import { GuidebookCategoryScreen } from '../screens/GuidebookCategoryScreen'
import { FeedbackScreen } from '../screens/FeedbackScreen'
import { AdminPanelScreen } from '../screens/AdminPanelScreen'
import { DirectorPanelScreen } from '../screens/DirectorPanelScreen'

export function AppRouter() {
  const { isLoading, isAuthenticated, needsPhoneVerification } = useAuth()

  if (isLoading) {
    return <LoadingScreen />
  }

  if (needsPhoneVerification) {
    return <PhoneVerificationScreen />
  }

  if (!isAuthenticated) {
    return <LoadingScreen message="Авторизация..." />
  }

  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/about" element={<AboutStudioScreen />} />
      <Route path="/how-it-works" element={<HowItWorksScreen />} />
      <Route path="/booking" element={<BookingScreen />} />
      <Route path="/my-bookings" element={<MyBookingsScreen />} />
      <Route path="/my-bookings/:id" element={<BookingDetailScreen />} />
      <Route path="/live-gallery" element={<LiveGalleryScreen />} />
      <Route path="/guidebook" element={<GuidebookScreen />} />
      <Route path="/guidebook/:category" element={<GuidebookCategoryScreen />} />
      <Route path="/feedback" element={<FeedbackScreen />} />
      <Route path="/admin" element={<AdminPanelScreen />} />
      <Route path="/director" element={<DirectorPanelScreen />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
