import { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '../utils/storage';

export const useWishlist = () => {
    // Initialize wishlist from localStorage on mount
    const [wishlist, setWishlist] = useState(() => {
        const savedWishlist = storage.get(STORAGE_KEYS.WISHLIST);
        return savedWishlist || [];
    });

    // Save wishlist to localStorage whenever it changes
    useEffect(() => {
        storage.set(STORAGE_KEYS.WISHLIST, wishlist);
    }, [wishlist]);

    /**
     * Add wine to wishlist
     */
    const addToWishlist = (wine) => {
        // Prevent duplicates
        if (!wishlist.some(item => item.id === wine.id)) {
            setWishlist(prev => [...prev, wine]);
            return true;
        }
        return false;
    };

    /**
     * Remove wine from wishlist
     */
    const removeFromWishlist = (wineId) => {
        setWishlist(prev => prev.filter(item => item.id !== wineId));
    };

    /**
     * Toggle wine in wishlist
     */
    const toggleWishlist = (wine) => {
        if (isInWishlist(wine.id)) {
            removeFromWishlist(wine.id);
            return false;
        } else {
            addToWishlist(wine);
            return true;
        }
    };

    /**
     * Check if wine is in wishlist
     */
    const isInWishlist = (wineId) => {
        return wishlist.some(item => item.id === wineId);
    };

    /**
     * Clear entire wishlist
     */
    const clearWishlist = () => {
        setWishlist([]);
    };

    /**
     * Get wishlist count
     */
    const getWishlistCount = () => {
        return wishlist.length;
    };

    return {
        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        getWishlistCount
    };
};
