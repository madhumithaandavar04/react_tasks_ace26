import productsData from '../../assets/products.json';
import { API_BASE_URL} from '../../utils/constants';

export const fetchProductsByCategory = async (categoryId) => {
  try {
    const res = await fetch(`${API_BASE_URL}/product?category=${categoryId}`);
    if (!res.ok) throw new Error('API unavailable');
    return await res.json();
  } catch(error) {
    // fetch local data
    return productsData[categoryId] || [];
  }
};
