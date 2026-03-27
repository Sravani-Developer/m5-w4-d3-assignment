import React from 'react';
import { Link, Routes, Route, Navigate } from 'react-router-dom';
import Home from './Home';
import Cart from './Cart';
import SignIn from './SignIn';
import Checkout from './Checkout';

function NavigationBar(props) {
  return (
    <>
      <div className="top-navbar">
        <Link to="/" className="brand-link">
          Shop 2 <span className="react-circle">R</span>eact
        </Link>

        <Link to="/cart" className="cart-link">
          <i className="fa-solid fa-cart-shopping"></i>
          <span className="cart-count">{props.totalQuantity} items</span>
        </Link>
      </div>

      <Routes>
        <Route
          path="/"
          element={
            <Home
              products={props.products}
              addQuantity={props.addQuantity}
              subtractQuantity={props.subtractQuantity}
            />
          }
        />
        <Route
          path="/cart"
          element={<Cart products={props.products} totalQuantity={props.totalQuantity} />}
        />
        <Route path="/signin" element={<SignIn signIn={props.signIn} />} />
        <Route
          path="/checkout"
          element={
            props.isSignedIn ? (
              <Checkout
                products={props.products}
                signedInUser={props.signedInUser}
              />
            ) : (
              <Navigate to="/signin" replace />
            )
          }
        />
      </Routes>
    </>
  );
}

export default NavigationBar;
