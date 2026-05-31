
import {
  GoogleOAuthProvider
} from '@react-oauth/google';
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import "./theme.css";
ReactDOM.createRoot(
  document.getElementById('root')
).render(

  <GoogleOAuthProvider
    clientId="1051447603510-lte734qcfqvf7c3dpfd6a02cp50228c9.apps.googleusercontent.com"
  >

    <App />

  </GoogleOAuthProvider>
)