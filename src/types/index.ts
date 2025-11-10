// User roles
export enum UserRole {
  CLIENT = 'client',
  ADMIN = 'admin',
  DIRECTOR = 'director'
}

// User interface
export interface User {
  id: string
  telegramId: number
  firstName: string
  lastName?: string
  phone?: string
  role: UserRole
  avatar?: string
}

// Booking status
export enum BookingStatus {
  SCHEDULED = 'scheduled',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

// Booking interface
export interface Booking {
  id: string
  userId: string
  date: string
  time: string
  duration: number
  location: string
  hallName: string
  type: string
  status: BookingStatus
  address: string
  mapUrl?: string
}

// Photo session status
export enum SessionStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  COMPLETED = 'completed'
}

// Photo interface
export interface Photo {
  id: string
  url: string
  thumbnailUrl: string
  width: number
  height: number
  createdAt: string
}

// Photo session interface
export interface PhotoSession {
  id: string
  bookingId: string
  userId: string
  status: SessionStatus
  photos: Photo[]
  startedAt?: string
  completedAt?: string
}

// Guidebook category
export enum GuidebookCategory {
  FOR_HER = 'for_her',
  FOR_HIM = 'for_him',
  COUPLE = 'couple',
  FRIENDS = 'friends',
  FAMILY = 'family'
}

// Guidebook item
export interface GuidebookItem {
  id: string
  category: GuidebookCategory
  title: string
  description: string
  images: string[]
}

// Analytics data (for director)
export interface Analytics {
  shootingsThisWeek: number
  shootingsThisMonth: number
  newClientsThisMonth: number
  revenue: number
  activeShootings: number
}
