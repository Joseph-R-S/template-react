import './App.css'
import AppRoutes from './routes/AppRoutes'
import { ThemeProvider } from './contexts/ThemeContext.jsx'

export default function App() {
  return (
    <ThemeProvider>
      <AppRoutes />
    </ThemeProvider>
  )
}
