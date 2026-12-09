import './index.css'
import App from './App.jsx'
import {NotesProvider} from './context/NotesContext.jsx'
import {BrowserRouter} from 'react-router-dom';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {ThemeProvider} from './context/ThemeContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <ThemeProvider>
        <NotesProvider>
        <App />
        </NotesProvider>
        </ThemeProvider>
      </BrowserRouter>
    </ThemeProvider>
    
  </StrictMode>,
)
