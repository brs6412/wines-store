// src/hooks/useFilters.js
// Filter state hook with optional localStorage persistence

import { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '../utils/storage';

export const useFilters = (persist = false) => {
    // Initialize filters from localStorage if persist is true
    const [filters, setFilters] = useState(() => {
        if (persist) {
            const savedFilters = storage.get(STORAGE_KEYS.FILTERS);
            return savedFilters || { color: 'all', flavor: 'all' };
        }
        return { color: 'all', flavor: 'all' };
    });

    // Save filters to localStorage if persist is enabled
    useEffect(() => {
        if (persist) {
            storage.set(STORAGE_KEYS.FILTERS, filters);
        }
    }, [filters, persist]);

    /**
     * Reset all filters to default
     */
    const resetFilters = () => {
        setFilters({ color: 'all', flavor: 'all' });
    };

    /**
     * Update a single filter
     */
    const updateFilter = (filterName, value) => {
        setFilters(prev => ({
            ...prev,
            [filterName]: value
        }));
    };

    /**
     * Check if any filters are active
     */
    const hasActiveFilters = () => {
        return filters.color !== 'all' || filters.flavor !== 'all';
    };

    return { 
        filters, 
        setFilters,
        updateFilter,
        resetFilters,
        hasActiveFilters
    };
};
