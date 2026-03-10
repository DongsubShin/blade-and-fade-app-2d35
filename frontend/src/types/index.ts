export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
export type QueueStatus = 'waiting' | 'in-chair' | 'completed' | 'cancelled';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'barber' | 'client';
}

export interface Barber extends User {
  specialties: string[];
  avatarUrl?: string;
  isAvailable: boolean;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
  category: 'haircut' | 'shave' | 'combo' | 'other';
}

export interface Appointment {
  id: string;
  clientId: string;
  barberId: string;
  serviceId: string;
  startTime: string;
  endTime: string;
  status: AppointmentStatus;
  totalPrice: number;
  notes?: string;
}

export interface QueueEntry {
  id: string;
  clientName: string;
  barberId?: string;
  serviceId: string;
  joinedAt: string;
  estimatedWaitMinutes: number;
  status: QueueStatus;
  position: number;
}

export interface DashboardStats {
  dailyRevenue: number;
  totalAppointments: number;
  activeQueueCount: number;
  occupancyRate: number;
}