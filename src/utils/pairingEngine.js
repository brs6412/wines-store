/**
 * Recommends wines based on food pairing
 * @param {Array} wines - Array of wine objects
 * @param {string} food - Food type to pair with
 * @returns {Array} - Array of recommended wines
 */
export const recommendWineForFood = (wines, food) => {
  return wines.filter(wine => wine.pairing.includes(food));
};

/**
 * Gets all unique food pairings from wine collection
 * @param {Array} wines - Array of wine objects
 * @returns {Array} - Array of unique food types
 */
export const getAllFoodPairings = (wines) => {
  const allPairings = wines.flatMap(wine => wine.pairing);
  return [...new Set(allPairings)];
};

/**
 * Finds wines that pair with multiple foods
 * @param {Array} wines - Array of wine objects
 * @param {Array} foods - Array of food types
 * @returns {Array} - Array of wines that pair with all specified foods
 */
export const findMultiFoodPairing = (wines, foods) => {
  return wines.filter(wine => 
    foods.every(food => wine.pairing.includes(food))
  );
};
