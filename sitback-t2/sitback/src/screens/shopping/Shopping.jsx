import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchProductsByCategory } from '../../services/api/api';
import ProductCard from '../../components/product-card/ProductCard';
import CartPanel from '../../components/cart-panel/CartPanel';
import './shopping.css';
import { CartStateContext } from '../../containers/cart-context/CartContext';

const Shopping = () => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { cartItems } = useContext(CartStateContext);

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      try {
        const data = await fetchProductsByCategory(categoryId);
        setProducts(data);
      } catch (error){
        setError('Failed to load products. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, [categoryId]);

  return (
      <section className={`shopping-page__layout ${cartItems.length > 0 ? 'shopping-page__layout--with-cart' : ''}`}>
        <main className="shopping-page__main">
          <section className="shopping-page__main-top"></section>
          {isLoading && (
            <section className="shopping-page__loader">
              <div className="loader" />
              <p className="shopping-page__loader-text">Loading products...</p>
            </section>
          )}

          {error && !isLoading && (
            <p className="shopping-page__error">{error}</p>
          )}

          {!isLoading && !error && (
            <section className="shopping-page__grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </section>
          )}
        </main>
         
        {cartItems.length > 0 && <CartPanel />}
      </section>
  );
};

export default Shopping;
