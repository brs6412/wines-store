export const storage = {
    /**
     * Get item from localStorage
     * @param {string} key - Storage key
     * @returns {any|null} Parsed value or null
     */
    get: (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error(`Error reading ${key} from localStorage:`, error);
            return null;
        }
    },

    /**
     * Save item to localStorage
     * @param {string} key - Storage key
     * @param {any} value - Value to store (will be JSON stringified)
     * @returns {boolean} Success status
     */
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            if (error.name === 'QuotaExceededError') {
                console.error('localStorage quota exceeded');
            } else {
                console.error(`Error writing ${key} to localStorage:`, error);
            }
            return false;
        }
    },

    /**
     * Remove item from localStorage
     * @param {string} key - Storage key
     * @returns {boolean} Success status
     */
    remove: (key) => {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error(`Error removing ${key} from localStorage:`, error);
            return false;
        }
    },

    /**
     * Clear all localStorage
     * @returns {boolean} Success status
     */
    clear: () => {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    },

    /**
     * Get all keys with a specific prefix
     * @param {string} prefix - Key prefix to search for
     * @returns {Array} Array of matching keys
     */
    getKeys: (prefix = '') => {
        try {
            const keys = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(prefix)) {
                    keys.push(key);
                }
            }
            return keys;
        } catch (error) {
            console.error('Error getting keys from localStorage:', error);
            return [];
        }
    },

    /**
     * Check if storage is available
     * @returns {boolean}
     */
    isAvailable: () => {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            console.log('Error checking if storage is available', e);
            return false;
        }
    }
};

// Storage keys constants
export const STORAGE_KEYS = {
    CART: 'wine-store-cart',
    TASTING_NOTES: 'wine-store-tasting-notes',
    USER_PREFERENCES: 'wine-store-preferences',
    WISHLIST: 'wine-store-wishlist',
    FILTERS: 'wine-store-filters',
    AGE_VERIFIED: 'wine-store-age-verified'
};
