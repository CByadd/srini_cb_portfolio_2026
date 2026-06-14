import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { UnderDevelopment } from 'react-under-dev';

createRoot(document.getElementById('root')).render(

  <UnderDevelopment enabled={true}>
  <StrictMode>
    <App />
  </StrictMode>,
   </UnderDevelopment>
)
