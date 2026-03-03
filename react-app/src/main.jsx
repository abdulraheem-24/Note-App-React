import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Blogs from './components/Blogs.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Blogs/>
  </StrictMode>,
)