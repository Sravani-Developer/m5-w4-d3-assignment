import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

function Cart(props) {
  useEffect(() => {
    document.title = 'Cart';
  }, []);

  // Only show products that were added to the cart
  const cartItems = props.products.filter((product) => product.value > 0);

  return (
    <div className="page-wrapper">
      <div className="cart-container">
        <h2 className="cart-heading">Your Cart Items</h2>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p className="empty-cart-text">
              There are {props.totalQuantity} items in your cart.
            </p>
            <Link to="/" className="continue-btn">
              Continue Shop
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items-panel">
              {cartItems.map((product) => (
                <div className="cart-row" key={product.id}>
                  <div className="cart-image-box">
                    <img
                      src={product.img}
                      alt={product.desc}
                      className="cart-thumb"
                    />
                    <p className="cart-product-name">{product.desc}</p>
                  </div>
                  <div className="cart-quantity">
                    <strong>Quantity: {product.value}</strong>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-actions">
              <Link to="/signin" className="checkout-btn">
                Check Out
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
