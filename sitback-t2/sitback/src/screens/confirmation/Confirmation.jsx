import { useNavigate } from 'react-router-dom';
import { formatPrice } from '../../utils/helpers';
import './confirmation.css';
import { useContext, memo } from 'react';
import AuthContext from '../../containers/auth-context/AuthContext';
import CartContext, { CartActionsContext, CartStateContext } from '../../containers/cart-context/CartContext';

const Confirmation = () => {
  const { cartItems, totalAmount } = useContext(CartStateContext);
  const { clearCart } = useContext(CartActionsContext);
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleContinueShopping = () => {
    clearCart();
    navigate('/categories/couches');
  };

  return (

    <section className="confirmation-page__container">
      <h1 className="confirmation-page__title">Order Confirmation</h1>
      <p className="confirmation-page__message">
        Thank you{currentUser ? `, ${currentUser.name}` : ''}, for shopping with us.
        The items will be delivered within 7 days.
      </p>

      <section className="confirmation-page__items">
        {cartItems.map((item) => (
          <article key={item.id} className="confirmation-item">
            <figure className="confirmation-item__image-wrapper">
              <img
                src={item.image}
                alt={item.name}
                className="confirmation-item__image"
              />
            </figure>
            <section className="confirmation-item__details">
              <div className='confirmation-item__meta-details'>
                <p className="confirmation-item__name">{item.name}</p>
                <p className="confirmation-item__price">{formatPrice(item.price)}</p>
              </div>
              <p className="confirmation-item__qty">Quantity: {item.quantity}</p>
              <p className="confirmation-item__description">
                Lorem ipsum is simply dummy text of the printing and typesetting
                industry. Lorem ipsum has been the industry&apos;s standard dummy text
                ever since the 1500s.
              </p>
            </section>
          </article>
        ))}
      </section>

      {cartItems.length > 0 && (
        <section className="confirmation-page__total">
          <span className="confirmation-page__total-label">Total:</span>
          <span className="confirmation-page__total-value">{formatPrice(totalAmount)}</span>
        </section>
      )}

      <button
        className="confirmation-page__continue-btn"
        onClick={handleContinueShopping}
      >
        Continue Shopping
      </button>
    </section>
  );
};

export default memo(Confirmation);
