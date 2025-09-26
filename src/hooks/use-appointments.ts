'use client';

import { useState, useEffect, useCallback } from 'react';
import { type Appointment } from '@/lib/types';

const APPOINTMENTS_STORAGE_KEY = 'indoreCareAppointments';

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedAppointments = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
      if (storedAppointments) {
        setAppointments(JSON.parse(storedAppointments));
      }
    } catch (error) {
      console.error('Failed to parse appointments from localStorage', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveAppointments = useCallback((updatedAppointments: Appointment[]) => {
    try {
      setAppointments(updatedAppointments);
      localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(updatedAppointments));
    } catch (error) {
      console.error('Failed to save appointments to localStorage', error);
    }
  }, []);

  const addAppointment = useCallback(
    (newAppointment: Omit<Appointment, 'id'>) => {
      const appointmentWithId: Appointment = {
        ...newAppointment,
        id: new Date().toISOString(),
      };
      saveAppointments([...appointments, appointmentWithId]);
      return appointmentWithId;
    },
    [appointments, saveAppointments]
  );

  const removeAppointment = useCallback(
    (appointmentId: string) => {
      const updatedAppointments = appointments.filter((appt) => appt.id !== appointmentId);
      saveAppointments(updatedAppointments);
    },
    [appointments, saveAppointments]
  );

  return { appointments, addAppointment, removeAppointment, isLoading };
}
