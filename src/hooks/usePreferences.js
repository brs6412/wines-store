import { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '../utils/storage';

const DEFAULT_PREFERENCES = {
  theme: 'light',
  currency: 'USD',
  sortBy: 'name',
  sortOrder: 'asc',
  itemsPerPage: 12,
  showOutOfStock: true,
  emailNotifications: false
};

export const usePreferences = () => {
  // Initialize preferences from localStorage on mount
  const [preferences, setPreferences] = useState(() => {
    const savedPreferences = storage.get(STORAGE_KEYS.USER_PREFERENCES);
    return savedPreferences || DEFAULT_PREFERENCES;
  });

  // Save preferences to localStorage whenever they change
  useEffect(() => {
    storage.set(STORAGE_KEYS.USER_PREFERENCES, preferences);
  }, [preferences]);

  /**
   * Update a single preference
   */
  const updatePreference = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  /**
   * Update multiple preferences at once
   */
  const updatePreferences = (updates) => {
    setPreferences(prev => ({
      ...prev,
      ...updates
    }));
  };

  /**
   * Reset all preferences to defaults
   */
  const resetPreferences = () => {
    setPreferences(DEFAULT_PREFERENCES);
  };

  /**
   * Get a specific preference value
   */
  const getPreference = (key) => {
    return preferences[key];
  };

  return {
    preferences,
    updatePreference,
    updatePreferences,
    resetPreferences,
    getPreference
  };
};
