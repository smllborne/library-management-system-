import { Route, Routes, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { ReadingListProvider } from './context/ReadingListContext.jsx'
import BookDetail from './pages/BookDetail.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import SpaceBookingPage from './pages/SpaceBookingPage.jsx'
import './App.css'

function App() {
  const routerNavigate = useNavigate()
  const navigate = (path) => {
    routerNavigate(path)
    window.scrollTo(0, 0)
  }

  return (
    <ReadingListProvider>
      <div className="app-shell">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage navigate={navigate} />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/spaces/book" element={
            <ProtectedRoute>
              <SpaceBookingPage />
            </ProtectedRoute>
          } />
        </Routes>
        <footer className="site-footer">
          <span>Made for curious minds.</span>
          <span>Find your next favorite.</span>
        </footer>
      </div>
    </ReadingListProvider>
  )
}

export default App
