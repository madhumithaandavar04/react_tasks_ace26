/**
 * format the price
 * @param {*} price 
 * @returns price
 */
export const formatPrice = (price) => {
  return `₹ ${price.toLocaleString('en-IN')}`;
};

/**
 * get the item from localstorage
 * @param {*} key 
 * @param {*} fallback 
 * @returns item
 */
export const getFromStorage = (key, fallback = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
};

/**
 * save the item to localstorage
 * @param {*} key 
 * @param {*} value 
 */
export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.error('Failed to save to localStorage');
  }
};

/**
 * remove item from localstorage
 * @param {*} key 
 */
export const removeFromStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch {
    console.error('Failed to remove from localStorage');
  }
};
