import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import {GoogleOAuthProvider} from '@react-oauth/google';
const ClIENT_ID=import.meta.env.VITE_APP_CLIENT_ID;
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <GoogleOAuthProvider clientId={ClIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  </BrowserRouter>
)
