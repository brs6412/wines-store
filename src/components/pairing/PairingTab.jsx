import React, { useState } from 'react';
import { recommendWineForFood } from '../../utils/pairingEngine';

const PairingTab = ({ wines }) => {
  const [selectedFood, setSelectedFood] = useState(null);
  const [result, setResult] = useState('');
  const foods = ['beef', 'lamb', 'pork', 'poultry', 'seafood', 'cheese', 'salad', 'dessert'];

  const handleFoodClick = (food) => {
    const recommendations = recommendWineForFood(wines, food);
    const rec = recommendations.map(w => w.name).join(', ') || 'No specific recommendations';
    setSelectedFood(food);
    setResult(rec);
  };

  return (
    <div className="content-card">
      <h2>Wine & Food Pairing Engine</h2>
      <p className="subtitle">Select a food type to find the perfect wine pairing</p>

      <div className="pairing-grid">
        {foods.map(food => (
          <button
            key={food}
            onClick={() => handleFoodClick(food)}
            className="pairing-btn"
          >
            {food}
          </button>
        ))}
      </div>

      {selectedFood && (
        <div className="result-box">
          <h3>Recommendation for {selectedFood}:</h3>
          <p>{result}</p>
        </div>
      )}

      <div className="info-box">
        <h3>Pairing Tips:</h3>
        <ul>
          <li>Red wines pair well with red meats and rich dishes</li>
          <li>White wines complement seafood and lighter fare</li>
          <li>Sparkling wines are versatile and great for celebrations</li>
          <li>Sweet wines balance spicy foods and desserts</li>
        </ul>
      </div>
    </div>
  );
};

export default PairingTab;

