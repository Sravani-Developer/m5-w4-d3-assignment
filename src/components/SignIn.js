import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SignIn(props) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [fbReady, setFbReady] = useState(false);
  const [fbError, setFbError] = useState('');
  const facebookAppId =
    process.env.REACT_APP_FACEBOOK_APP_ID || '1290744199780415';

  useEffect(() => {
    document.title = 'Sign In';
  }, []);

  useEffect(() => {
    if (!facebookAppId) {
      setFbError('Facebook App ID is missing.');
      return undefined;
    }

    const initializeFacebookSdk = () => {
      if (!window.FB) {
        return;
      }

      window.FB.init({
        appId: facebookAppId,
        cookie: true,
        xfbml: false,
        version: 'v19.0'
      });

      setFbReady(true);
      setFbError('');
    };

    if (window.FB) {
      initializeFacebookSdk();
      return undefined;
    }

    window.fbAsyncInit = initializeFacebookSdk;

    const existingScript = document.getElementById('facebook-jssdk');

    if (!existingScript) {
      const script = document.createElement('script');
      script.id = 'facebook-jssdk';
      script.async = true;
      script.defer = true;
      script.crossOrigin = 'anonymous';
      script.src = 'https://connect.facebook.net/en_US/sdk.js';
      script.onerror = () => {
        setFbError('Unable to load Facebook login right now.');
      };
      document.body.appendChild(script);
    }

    return () => {
      window.fbAsyncInit = null;
    };
  }, [facebookAppId]);

  const handleFormLogin = (event) => {
    event.preventDefault();
    const userName = name.trim() || 'Rich West';
    props.signIn({
      name: userName,
      email: email.trim(),
      picture: ''
    });
    navigate('/checkout');
  };

  const handleFacebookLogin = () => {
    if (!window.FB || !fbReady) {
      setFbError('Facebook login is still loading. Try again in a moment.');
      return;
    }

    setFbError('');

    window.FB.login(
      (loginResponse) => {
        if (!loginResponse || !loginResponse.authResponse) {
          setFbError('Facebook sign in was not completed.');
          return;
        }

        window.FB.api('/me', { fields: 'name,email,picture' }, (profileResponse) => {
          if (!profileResponse || profileResponse.error) {
            setFbError('Facebook profile data could not be loaded.');
            return;
          }

          props.signIn({
            name: profileResponse.name || 'Rich West',
            email: profileResponse.email || '',
            picture: profileResponse.picture?.data?.url || ''
          });
          navigate('/checkout');
        });
      },
      { scope: 'public_profile,email' }
    );
  };

  return (
    <div className="page-wrapper">
      <div className="auth-card">
        <div className="panel-header">
          <h2 className="screen-title">Sign In</h2>
        </div>

        <div className="auth-body">
          <p className="auth-text">Please login using one of the following:</p>

          <form className="login-form-card" onSubmit={handleFormLogin}>
            <label className="form-label" htmlFor="nameInput">
              Name:
            </label>
            <input
              id="nameInput"
              className="form-input"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />

            <label className="form-label" htmlFor="emailInput">
              Email:
            </label>
            <input
              id="emailInput"
              className="form-input"
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>

          <button className="facebook-btn" onClick={handleFacebookLogin}>
            <i className="fa-brands fa-facebook-f"></i>
            LOGIN WITH FACEBOOK
          </button>

          {fbError ? <p className="facebook-error">{fbError}</p> : null}
        </div>
      </div>
    </div>
  );
}

export default SignIn;
