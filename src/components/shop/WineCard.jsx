import React from 'react';
import { Heart } from 'lucide-react';

const WineCard = ({ wine, onAddToCart, onToggleWishlist, isInWishlist }) => {
    const handleWishlistClick = (e) => {
        e.stopPropagation(); // Prevent card click if card is clickable
        onToggleWishlist(wine);
    };

    return (
        <div className="wine-card">
            <div className="wine-card-header">
                <h3>{wine.name}</h3>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span className={`badge badge-${wine.color}`}>{wine.color}</span>

                    {/* Wishlist heart icon */}
                    {onToggleWishlist && (
                    <button
                    onClick={handleWishlistClick}
                    style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '0.25rem',
                    display: 'flex',
                    alignItems: 'center'
                    }}
                    title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                        <Heart
                        size={20}
                        fill={isInWishlist ? '#b91c1c' : 'none'}
                        color={isInWishlist ? '#b91c1c' : '#6b7280'}
                        style={{ transition: 'all 0.2s' }}
                    />
                        </button>
                        )}
                    </div>
                </div>

                <p className="wine-region">{wine.region}</p>
                <p className="wine-description">{wine.description}</p>

                {wine.vintage && (
                <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                    Vintage: {wine.vintage}
                </p>
                )}

                <div className="wine-pairing">
                    <p className="pairing-label">Pairs with:</p>
                    <div className="pairing-tags">
                        {wine.pairing.map(food => (
                        <span key={food} className="pairing-tag">{food}</span>
                        ))}
                    </div>
                </div>

                <div className="wine-footer">
                    <span className="wine-price">${wine.price}</span>
                    <button 
                    onClick={() => onAddToCart(wine)} 
                    className="btn-primary"
                >
                        {'Add to Cart'}
                </button>
            </div>
        </div>
        );
};

export default WineCard;
