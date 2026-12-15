import Nav from "../components/Nav";
import { useStore } from "../context/useStore";
import "./CartPage.css";

const formatPrice = (price) => `€${Number(price).toFixed(2)}`;

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart } = useStore();
  const subtotal = cart.reduce((total, item) => total + Number(item.price) * item.quantity, 0);

  return (
    <>
      <Nav />
      <main className="cart-page">
        <h1>Your Cart</h1>
        {cart.length === 0 ? (
          <p className="cart-empty">Your cart is empty.</p>
        ) : (
          <div className="cart-layout">
            <section className="cart-items" aria-label="Cart items">
              {cart.map((item) => (
                <article className="cart-item" key={item.key}>
                  <img src={item.image} alt={item.title} />
                  <div className="cart-item-details">
                    <h2>{item.title}</h2>
                    <p>{formatPrice(item.price)}</p>
                    <div className="cart-item-actions">
                      <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.title}`}
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.title}`}
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="cart-remove"
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <strong className="cart-line-total">
                    {formatPrice(Number(item.price) * item.quantity)}
                  </strong>
                </article>
              ))}
            </section>
            <aside className="cart-summary" aria-label="Order summary">
              <h2>Order Summary</h2>
              <div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
              <div><span>Total</span><strong>{formatPrice(subtotal)}</strong></div>
              <button
                className="cart-total-button"
                type="button"
                disabled
                aria-label="Checkout unavailable"
              >
                Checkout
              </button>
            </aside>
          </div>
        )}
      </main>
    </>
  );
};

export default CartPage;