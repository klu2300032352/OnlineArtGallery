import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app.js';
import store from './store.js';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Provider as ReduxProvider } from 'react-redux';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

// Initialize and render the app. Don't block rendering if fetching
// the Stripe publishable key fails or `REACT_APP_SERVER_URL` is not set.
(async () => {
  let stripePromise = null;

  try {
    const serverUrl = process.env.REACT_APP_SERVER_URL;
    if (serverUrl) {
      const res = await fetch(`${serverUrl}/stripe-publishable-key`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.stripePK) {
          stripePromise = loadStripe(data.stripePK);
        } else {
          console.warn('Stripe publishable key missing in response');
        }
      } else {
        console.warn('Failed to fetch stripe key, status:', res.status);
      }
    } else {
      console.warn('REACT_APP_SERVER_URL not set; skipping stripe initialization');
    }
  } catch (err) {
    console.warn('Error fetching stripe publishable key:', err);
  }

  const root = ReactDOM.createRoot(document.getElementById('root'));

  root.render(
    <React.StrictMode>
      <ReduxProvider store={store}>
        <HelmetProvider>
          <BrowserRouter>
            <Elements stripe={stripePromise}>
              <App />
            </Elements>
          </BrowserRouter>
        </HelmetProvider>
      </ReduxProvider>
    </React.StrictMode>
  );

})();
