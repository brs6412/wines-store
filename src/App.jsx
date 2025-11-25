import React, { useState, useEffect } from 'react';
import Header from './components/common/Header';
import Navigation from './components/common/Navigation';
import AgeVerification from './components/AgeVerification';
import ShopTab from './components/shop/ShopTab';
import ShoppingCart from './components/shop/ShoppingCart';
import PairingTab from './components/pairing/PairingTab';
import HarvestTab from './components/harvest/HarvestTab';
import EducationTab from './components/education/EducationTab';
import TastingTab from './components/tasting/TastingTab';
import { useCart } from './hooks/useCart';
import { useFilters } from './hooks/useFilters';
import { useTastingNotes } from './hooks/useTastingNotes';
import { useWishlist } from './hooks/useWishlist';
import { usePreferences } from './hooks/usePreferences';
import { wines as wineData } from './data/wines';
import { harvestSchedule } from './data/harvestSchedule';
import { viniInfo } from './data/viniInfo';
import { storage, STORAGE_KEYS } from './utils/storage';
import { loadWithDelay } from './utils/loading';
import './App.css';

const App = () => {
    // Check if user previously verified age
    const [ageVerified, setAgeVerified] = useState(() => {
        return storage.get(STORAGE_KEYS.AGE_VERIFIED) || false;
    });

    const [activeTab, setActiveTab] = useState('shop');
    const [wines, setWines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingProgress, setLoadingProgress] = useState(0);

    // All hooks with storage
    const { cart, addToCart, removeFromCart } = useCart();
    const { filters, setFilters, resetFilters, hasActiveFilters } = useFilters(false); // Set to true to persist filters
    const { tastingNotes, addTastingNote } = useTastingNotes();
    const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
    const { preferences, updatePreference } = usePreferences();

    // Load wines with simulated delay
    useEffect(() => {
        const loadWines = async () => {
            try {
                setLoading(true);
                setLoadingProgress(0);

                // Simulate loading progress
                const progressInterval = setInterval(() => {
                    setLoadingProgress(prev => {
                        if (prev >= 90) {
                            clearInterval(progressInterval);
                            return 90;
                        }
                        return prev + 10;
                    });
                }, 100);

                // Load wines with delay (800-1500ms)
                const loadedWines = await loadWithDelay(() => wineData);

                clearInterval(progressInterval);
                setLoadingProgress(100);

                // Small delay to show 100% before hiding
                await new Promise(resolve => setTimeout(resolve, 200));

                setWines(loadedWines);
            } catch (err) {
                console.error('Error loading wines:', err);
            } finally {
                setLoading(false);
            }
        };

        loadWines();
    }, []);

    // Save age verification status
    const handleAgeVerification = () => {
        setAgeVerified(true);
        storage.set(STORAGE_KEYS.AGE_VERIFIED, true);
    };

    // Show age verification
    if (!ageVerified) {
        return <AgeVerification onVerify={handleAgeVerification} />;
    }

    // Show loading state with progress
    if (loading) {
        return (
            <div className="app">
                <Header cartCount={cart.length} />
                <div className="container main-content">
                    <div className="content-card">
                        <div style={{ textAlign: 'center', padding: '3rem' }}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <div style={{
                                width: '60px',
                                height: '60px',
                                border: '4px solid #fee2e2',
                                borderTop: '4px solid #b91c1c',
                                borderRadius: '50%',
                                margin: '0 auto',
                                animation: 'spin 1s linear infinite'
                                }}></div>
                        </div>
                        <h2 style={{ marginBottom: '0.5rem' }}>Loading Our Wine Collection</h2>
                        <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
                            Preparing {wineData.length} exquisite wines from around the world...
                        </p>

                        {/* Progress bar */}
                        <div style={{
                        width: '100%',
                        maxWidth: '400px',
                        height: '8px',
                        backgroundColor: '#fee2e2',
                        borderRadius: '4px',
                        margin: '0 auto',
                        overflow: 'hidden'
                        }}>
                        <div style={{
                        width: `${loadingProgress}%`,
                        height: '100%',
                        backgroundColor: '#b91c1c',
                        transition: 'width 0.3s ease',
                        borderRadius: '4px'
                        }}></div>
                </div>
                <p style={{ 
                color: '#b91c1c', 
                fontSize: '0.875rem', 
                marginTop: '0.5rem',
                fontWeight: '600'
                }}>
                {loadingProgress}%
            </p>
        </div>
    </div>
    </div>

    {/* CSS animation for spinner */}
    <style>{`
    @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
    }
    `}</style>
      </div>
      );
}

// Main app
return (
    <div className="app">
        <Header cartCount={cart.length} onCartClick={() => setActiveTab('cart')}/>
        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="container main-content">
            {activeTab === 'shop' && (
            <ShopTab 
            wines={wines}
            filters={filters}
            onFilterChange={setFilters}
            cart={cart}
            onAddToCart={addToCart}
            onRemoveFromCart={removeFromCart}
            onToggleWishlist={toggleWishlist}
            isInWishlist={isInWishlist}
        />
                )}
            {activeTab === 'pairing' && <PairingTab wines={wines} />}
            {activeTab === 'harvest' && <HarvestTab schedules={harvestSchedule} />}
            {activeTab === 'education' && <EducationTab viniInfo={viniInfo} />}
            {activeTab === 'tasting' && (
            <TastingTab 
            tastingNotes={tastingNotes}
            onAddNote={addTastingNote}
        />
                )}
            {activeTab === 'cart' && (
            <ShoppingCart
            cart={cart}
            onRemoveFromCart={removeFromCart}
        />
                )}
        </div>

        {/* Debug info - remove in production */}
        {import.meta.env.DEV && (
        <div style={{ 
        position: 'fixed', 
        bottom: 10, 
        right: 10, 
        background: '#1f2937', 
        color: 'white', 
        padding: '0.5rem', 
        borderRadius: '0.25rem',
        fontSize: '0.75rem',
        fontFamily: 'monospace'
        }}>
        <div>Wines: {wines.length}</div>
        <div>Cart: {cart.length}</div>
        <div>Wishlist: {wishlist.length}</div>
        <div>Notes: {tastingNotes.length}</div>
        <div>Filters: {hasActiveFilters() ? 'Active' : 'None'}</div>
    </div>
    )}
</div>
);
};

export default App;
