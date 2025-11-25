import React from 'react';
import WineFilters from './WineFilters';
import WineCard from './WineCard';
import ShoppingCart from './ShoppingCart';

const ShopTab = ({ 
    wines, 
    filters, 
    onFilterChange, 
    cart, 
    onAddToCart, 
    onRemoveFromCart,
    onToggleWishlist,
    isInWishlist
}) => {
    const filteredWines = wines.filter(wine => {
        const colorMatch = filters.color === 'all' || wine.color === filters.color;
        const flavorMatch = filters.flavor === 'all' || wine.flavor === filters.flavor;
        return colorMatch && flavorMatch;
    });

    return (
        <div>
            <WineFilters filters={filters} onFilterChange={onFilterChange} />

            {filteredWines.length === 0 ? (
            <div className="content-card">
                <p style={{ textAlign: 'center', color: '#6b7280' }}>
                    No wines match your filters. Try adjusting your selection.
                </p>
            </div>
            ) : (
            <>
            <div style={{ marginBottom: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>
                Showing {filteredWines.length} of {wines.length} wines
            </div>

            <div className="wine-grid">
                {filteredWines.map(wine => (
                <WineCard 
                key={wine.id} 
                wine={wine} 
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
                isInWishlist={isInWishlist && isInWishlist(wine.id)}
            />
                    ))}
            </div>
    </>
    )}

{cart.length > 0 && (
    <ShoppingCart cart={cart} onRemoveFromCart={onRemoveFromCart} />
    )}
    </div>
);
};

export default ShopTab;
