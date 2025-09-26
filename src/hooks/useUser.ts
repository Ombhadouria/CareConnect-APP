'use client';

import { useState, useEffect, useCallback } from 'react';
import { type UserProfile } from '@/lib/types';

const USER_PROFILE_STORAGE_KEY = 'careconnectUserProfile';

const defaultUser: UserProfile = {
  name: 'Test User',
  email: 'test@example.com',
  phone: '123-456-7890',
  address: '123 Health St, Wellness City',
};

export function useUser() {
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(USER_PROFILE_STORAGE_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(defaultUser);
        localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(defaultUser));
      }
    } catch (error) {
      console.error('Failed to parse user profile from localStorage', error);
      setUser(defaultUser);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateUser = useCallback((updatedProfile: UserProfile) => {
    try {
      setUser(updatedProfile);
      localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(updatedProfile));
    } catch (error) {
      console.error('Failed to save user profile to localStorage', error);
    }
  }, []);

  return { user, updateUser, isLoading };
}
