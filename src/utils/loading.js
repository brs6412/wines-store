/**
 * Simulate network delay
 * @param {number} ms - Milliseconds to delay (default: random 500-1500ms)
 * @returns {Promise} Promise that resolves after delay
 */
export const simulateDelay = (ms) => {
  // If no delay specified, use random realistic delay
  const delay = ms || Math.random() * 1000 + 500; // 500-1500ms
  return new Promise(resolve => setTimeout(resolve, delay));
};

/**
 * Load data with simulated delay
 * @param {Function} dataLoader - Function that returns the data
 * @param {number} minDelay - Minimum delay in ms (default: 800)
 * @param {number} maxDelay - Maximum delay in ms (default: 1500)
 * @returns {Promise} Promise that resolves with data after delay
 */
export const loadWithDelay = async (dataLoader, minDelay = 800, maxDelay = 1500) => {
  const delay = Math.random() * (maxDelay - minDelay) + minDelay;
  await simulateDelay(delay);
  return dataLoader();
};

/**
 * Simulate progressive loading (like streaming)
 * @param {Array} items - Items to load
 * @param {Function} onChunk - Callback for each chunk
 * @param {number} chunkSize - Items per chunk (default: 5)
 * @param {number} chunkDelay - Delay between chunks in ms (default: 300)
 */
export const loadProgressively = async (items, onChunk, chunkSize = 5, chunkDelay = 300) => {
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);
    onChunk(chunk);
    if (i + chunkSize < items.length) {
      await simulateDelay(chunkDelay);
    }
  }
};

/**
 * Load with progress tracking
 * @param {Function} dataLoader - Function that returns the data
 * @param {Function} onProgress - Callback with progress (0-100)
 * @param {number} duration - Total duration in ms (default: 1200)
 * @returns {Promise} Promise that resolves with data
 */
export const loadWithProgress = async (dataLoader, onProgress, duration = 1200) => {
  const steps = 20;
  const stepDelay = duration / steps;

  for (let i = 0; i <= steps; i++) {
    onProgress(Math.round((i / steps) * 100));
    await simulateDelay(stepDelay);
  }

  return dataLoader();
};
