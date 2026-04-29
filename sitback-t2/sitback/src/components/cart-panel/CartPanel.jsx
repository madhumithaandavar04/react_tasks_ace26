import { useNavigate } from 'react-router-dom';
import { formatPrice } from '../../utils/helpers';
import './cart-panel.css';
import { useContext, memo } from 'react';
import { CartActionsContext, CartStateContext } from '../../containers/cart-context/CartContext';

const CartPanel = () => {
  const { increaseQuantity, decreaseQuantity } = useContext(CartActionsContext);
  const { cartItems, totalAmount } = useContext(CartStateContext)
  const navigate = useNavigate();

  if (cartItems.length === 0) return null;

  const handlePlaceOrder = () => {
    navigate('/confirmOrder');
  };

  return (
    <aside className="cart-panel">
      <span className="cart-panel__title">MY CART
        <div className='title-underline'></div>
      </span>

      <section className="cart-panel__items">
        {cartItems.map((item) => (
          <article key={item.id} className="cart-panel__item">
            <figure className='cart-panel__item-image-wrapper'>
              <img
                src={item.image}
                alt={item.name}
                className="cart-panel__item-image"
              />
            </figure>
            <section className="cart-panel__item-details">
              <p className="cart-panel__item-name">{item.name}</p>
              <p className="cart-panel__item-price">{formatPrice(item.price)}</p>
              <section className="cart-panel__item-qty">
                <button
                  className="cart-panel__qty-btn"
                  onClick={() => decreaseQuantity(item.id)}
                >
                  −
                </button>
                <span className="cart-panel__qty-value">{item.quantity}</span>
                <button
                  className="cart-panel__qty-btn"
                  onClick={() => increaseQuantity(item.id)}
                >
                  +
                </button>
              </section>
            </section>
          </article>
        ))}
      </section>

      <section className="cart-panel__footer">
        <section className="cart-panel__total">
          <span className="cart-panel__total-label">TOTAL AMOUNT</span>
          <span className="cart-panel__total-value">{formatPrice(totalAmount)}</span>
        </section>
        <button
          className="cart-panel__place-order-btn"
          onClick={handlePlaceOrder}
        >
          PLACE ORDER
        </button>
      </section>
    </aside>
  );
};



export default memo(CartPanel);
