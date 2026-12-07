import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Likes from './likes.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <Likes />
    </StrictMode>,
)