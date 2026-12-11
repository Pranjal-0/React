import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Friendlist from './Friendlist'

createRoot(document.getElementById('root')).render(
  <StrictMode>``
    <Friendlist />
  </StrictMode>,
)
