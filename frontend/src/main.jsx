import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Counter2 from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <section className="">
      <Counter2 x="+" y="-" />
    </section>
  </StrictMode>
)