import { useContext, memo } from 'react';
import { formatPrice } from '../../utils/helpers';
import './product-card.css';
import { CartActionsContext } from '../../containers/cart-context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartActionsContext);
  const guaranteeText = `${product.guarantee} YEARS GUARANTEE`;

  return (
    <article className="product-card">
      <figure className="product-card__image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
        // loading="lazy"
        />
      </figure>

      <section className="product-card__body">
        <section className="product-card__meta">
          <h2 className="product-card__name">{product.name}</h2>
          <span className="product-card__price">{formatPrice(product.price)}</span>
        </section>

        <p className="product-card__description">{product.description}</p>

        <section className="product-card__guarantee">
          <span className="product-card__guarantee-icon"><img src="/src/assets/insurance.png" className='guard-icon' alt="guard" /></span>
          <span className="product-card__guarantee-text">{guaranteeText}</span>
        </section>

        <button
          className="product-card__add-btn"
          onClick={() => addToCart(product)}
        >
          ADD TO CART
        </button>
      </section>
    </article>
  );
};

export default memo(ProductCard);
