import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import HomePage from './pages/HomePage'
import CanvasPage from './pages/CanvasPage'
import OnboardingPage from './pages/OnboardingPage'
import { BoardProvider } from './context/BoardContext'
import './App.css'

function App() {
  return (
    <Router>
      <BoardProvider>
        <div className="App">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/canvas/:boardId?" element={<CanvasPage />} />
          </Routes>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#fff',
                color: '#374151',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              },
            }}
          />
        </div>
      </BoardProvider>
    </Router>
  )
}

export default App
