import api from './axios';
import { Appointment, Service, Barber } from '../../types';

export const bookingService = {
  getServices: async (): Promise<Service[]> => {
    const { data } = await api.get('/services');
    return data;
  },

  getBarbers: async (): Promise<Barber[]> => {
    const { data } = await api.get('/barbers');
    return data;
  },

  createAppointment: async (bookingData: Partial<Appointment>): Promise<Appointment> => {
    const { data } = await api.post('/appointments', bookingData);
    return data;
  },

  getDashboardStats: async (): Promise<any> => {
    const { data } = await api.get('/admin/stats');
    return data;
  }
};