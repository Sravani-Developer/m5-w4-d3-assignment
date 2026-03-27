import React, { useEffect } from 'react';

function Checkout(props) {
  useEffect(() => {
    document.title = 'Check Out';
  }, []);

  return (
    <div className="page-wrapper">
      <div className="auth-card">
        <div className="panel-header">
          <h2 className="screen-title">Check Out</h2>
        </div>

        <div className="checkout-body">
          <div className="welcome-row">
            <i className="fa-solid fa-user checkout-icon"></i>
            <p className="welcome-text">
              Welcome Back {props.signedInUser}!
            </p>
          </div>

          <p className="checkout-message">Time to check out?</p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
